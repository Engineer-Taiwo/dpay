import {useState, useMemo, useEffect} from 'react'
import InputField from './ui/InputField'
import {useChainId, useConfig, useConnection, useWriteContract, useWaitForTransactionReceipt} from 'wagmi'
import { readContract, waitForTransactionReceipt } from '@wagmi/core'
import { chainsToDPay, erc20Abi, dpayAbi } from '../constant';
import { calculateTotal } from '@/utils/calculateTotal/calculateTotal';
import { CgSpinner } from "react-icons/cg"


export default function AirdropForm() {
    const [tokenAddress, setTokenAddress] = useState(''); 
    const [amounts, setAmounts] = useState('');
    const [recipients, setRecipients] = useState('');
    const chainId = useChainId();
    const config = useConfig();
    const { address, status, connector } = useConnection()
    const { data: hash,  isPending, error, mutateAsync } = useWriteContract()
    const account = useConnection()
    const { isLoading: isConfirming, isSuccess: isConfirmed, isError } = useWaitForTransactionReceipt({
        confirmations: 1,
        hash,
    })
    
    const total: number = useMemo(() => calculateTotal(amounts), [amounts]);

    async function getApprovedAmount(dPayAdd: string | null): Promise<number> {
        if(!dPayAdd) {
            alert('DPay address not found for the current chain.');
            return 0;
        }
        const result = await readContract(config, {
            abi: erc20Abi,
            address: tokenAddress as `0x${string}`,
            functionName: 'allowance',
            args: [account.address as `0x${string}`, dPayAdd as `0x${string}`],
        });
        return result as number;
    }
    async function handleSubmit() {
        const dpayAddress = chainsToDPay[chainId]?.dpay
        const approvedAmount = await getApprovedAmount(dpayAddress)

        console.log('Approved Amount:', approvedAmount);
        console.log('Total Amount:', total);
        
        if(approvedAmount < total) {
            const approvalHash = await mutateAsync({
                address: tokenAddress as `0x${string}`,
                abi: erc20Abi,
                functionName: 'approve',
                args: [dpayAddress as `0x${string}`, total],
            })
            const approvalReceipt = await waitForTransactionReceipt(config, {
                hash: approvalHash
            })


            const airdropHash = await mutateAsync({
                address: dpayAddress as `0x${string}`,
                abi: dpayAbi,
                functionName: 'airdropERC20',
                args: [tokenAddress as `0x${string}`, 
                    recipients.split(/[,\n]+/).map((addr) => addr.trim()).filter((addr) => addr !== ""), 
                    amounts.split(/[,\n]+/).map((num) => num.trim()).filter((num) => num !== "").map((num) => parseFloat(num)),
                    BigInt(total)
                ],
            })
            const airdropReceipt = await waitForTransactionReceipt(config, {
                hash: airdropHash
            })
        } else {
            const airdropHash = await mutateAsync({
                address: dpayAddress as `0x${string}`,
                abi: dpayAbi,
                functionName: 'airdropERC20',
                args: [tokenAddress as `0x${string}`, 
                    recipients.split(/[,\n]+/).map((addr) => addr.trim()).filter((addr) => addr !== ""), 
                    amounts.split(/[,\n]+/).map((num) => num.trim()).filter((num) => num !== "").map((num) => parseFloat(num)),
                    BigInt(total)
                ],
            })
            const airdropReceipt = await waitForTransactionReceipt(config, {
                hash: airdropHash
            })
        }
    }

    function getButtonContent() {
        if (isPending)
            return (
                <div className="flex items-center justify-center gap-2 w-full">
                    <CgSpinner className="animate-spin" size={20} />
                    <span>Confirming in wallet...</span>
                </div>
            )
        if (isConfirming)
            return (
                <div className="flex items-center justify-center gap-2 w-full">
                    <CgSpinner className="animate-spin" size={20} />
                    <span>Waiting for transaction to be included...</span>
                </div>
            )
        if (error || isError) {
            console.log(error)
            return (
                <div className="flex items-center justify-center gap-2 w-full">
                    <span>Error, see console.</span>
                </div>
            )
        }
        if (isConfirmed) {
            return "Transaction confirmed."
        }
        return "Send Token"
    }

    useEffect(() => {
        const savedTokenAddress = localStorage.getItem("tokenAddress");
        const savedRecipients = localStorage.getItem("recipients");
        const savedAmounts = localStorage.getItem("amounts");

        if(savedTokenAddress) setTokenAddress(savedTokenAddress);
        if(savedRecipients) setRecipients(savedRecipients);
        if(savedAmounts) setAmounts(savedAmounts);
    },
     [])

    useEffect(() => {
        localStorage.setItem("tokenAddress", tokenAddress)
    }, [tokenAddress])
     useEffect(() => {
        localStorage.setItem("recipients", recipients)
    }, [recipients])
     useEffect(() => {
        localStorage.setItem("amounts", amounts)
    }, [amounts])
    
    return (
        <div className="pt-8 pl-6">
            <InputField
                label="Token"
                placeholder="0x0000....."
                value={tokenAddress}
                onChange={(e) => setTokenAddress(e.target.value)}
            />

            <InputField
                label="Amount"
                placeholder={"100\n200\n300"}
                value={amounts}
                large
                onChange={(e) => setAmounts(e.target.value)}
            />

            <InputField
            label="Recipients"
            placeholder={"0x0000.....\n0x0000.....\n0x0000....."}
            value={recipients}
            large
            onChange={(e) => setRecipients(e.target.value)}
            />

        <button
            onClick={handleSubmit}
            className="cursor-pointer mt-4 rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
            {getButtonContent()}
        </button>
        </div>
    );
}
