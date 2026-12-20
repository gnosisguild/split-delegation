import { config } from 'dotenv'
import { Chain, PublicClient, createPublicClient, http } from 'viem'

config()

// Our Keycard key, so brovider (rpc.snapshot.org) counts these requests as
// ours. Sent as a header, never in the URL
const BROVIDER_API_KEY = process.env.BROVIDER_API_KEY

export default function (chain: Chain): PublicClient {
  const url = `https://rpc.snapshot.org/${chain.id}?client=split-delegation`

  return createPublicClient({
    chain,
    transport: http(url, {
      fetchOptions: BROVIDER_API_KEY
        ? { headers: { 'x-api-key': BROVIDER_API_KEY } }
        : undefined,
    }),
  })
}
