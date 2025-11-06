# Quick Setup Guide

## Environment Variables

Create a `.env` file in the root directory with the following:

```env
# Infrared Finance Points Contract Address
IR_POINTS_CONTRACT_ADDRESS=0xb71b3DaEA39012Fb0f2B14D2a9C86da9292fC126

# Berachain RPC Configuration
BERACHAIN_RPC_URL=https://lb.drpc.org/berachain/Ai6TLA5b-E8Lp02fQOaXq4sQsbhCaDAR8LA2EklbR4ac
BERACHAIN_CHAIN_ID=80094
```

## Contract Details

- **Contract Address**: `0xb71b3DaEA39012Fb0f2B14D2a9C86da9292fC126` (Infrared Core Contract)
- **RPC URL**: `https://lb.drpc.org/berachain/Ai6TLA5b-E8Lp02fQOaXq4sQsbhCaDAR8LA2EklbR4ac`
- **Chain ID**: `80094`

## Next Steps

1. Copy the environment variables above into a `.env` file
2. Run `npm install` (if not already done)
3. Run `npm run dev` to start the development server
4. Test the address lookup functionality

## Security Note

⚠️ The RPC URL contains an API key. Keep your `.env` file secure and never commit it to version control (it's already in `.gitignore`).

