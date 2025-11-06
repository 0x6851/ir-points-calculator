# IR Points Calculator

A web application to calculate the value of Infrared Finance points based on projected FDV and airdrop allocation.

## Features

- **Manual Points Entry**: Enter your points directly
- **Address Lookup**: Paste a wallet address to fetch points from the smart contract
- **Configurable Parameters**:
  - Total Airdrop % (default: 10%)
  - Projected FDV in millions (default: $200m)
  - Total Points (default: 119,864,816.52)
- **Real-time Calculations**: See your estimated token value instantly

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables** (Optional)
   
   The app now uses Infrared Finance's public API endpoints directly, so no environment variables are required!
   
   However, if you want to customize the chain ID, you can create a `.env` file:
   ```env
   # Optional - defaults to 80094 (Berachain)
   BERACHAIN_CHAIN_ID=80094
   ```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Deployment to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard:
   - `IR_POINTS_CONTRACT_ADDRESS`
   - `BERACHAIN_RPC_URL` (or `NEXT_PUBLIC_BERACHAIN_RPC_URL`)
4. Deploy

## API Integration

The app uses Infrared Finance's public API endpoints (same as their website):
- **Primary**: `https://infrared.finance/api/user-balance?userAddress={address}&chainld=80094`
- **Fallback**: `https://infrared.finance/api/points/user/{address}/history?chainId=80094`

These endpoints are the same ones used by the official `infrared.finance/points` page, discovered through network inspection.

## Calculation Formula

- **Point Value** = (FDV × Airdrop %) / Total Points
- **Your Token Value** = Your Points × Point Value

## Data Sources

- **API Endpoints**: 
  - Primary: `https://infrared.finance/api/user-balance?userAddress={address}&chainld=80094`
  - Fallback: `https://infrared.finance/api/points/user/{address}/history?chainId=80094`
  - Source: Network inspection of `infrared.finance/points` page
  - Location: `app/api/points/route.ts`
- **Total Points**: Default value of 119,864,816.52 (editable by user)

## Troubleshooting

- **"Failed to fetch points from Infrared Finance API"**: 
  - Check your internet connection
  - The API endpoint might be temporarily unavailable
  - Try entering points manually as a workaround
- **"No points found"**: The address may not have any points in the Infrared Finance points program
- **CORS errors**: If deploying, ensure your server can make requests to `infrared.finance/api`

