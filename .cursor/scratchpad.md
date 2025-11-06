# IR Points Calculator - Project Scratchpad

## Background and Motivation

The user wants to create a web application to calculate the value of Infrared Finance points. The app should:

1. Allow users to manually enter points OR check points of a wallet balance
2. Allow users to configure:
   - % of supply allocated to points airdrop (default: 10%)
   - Projected FDV (default: $200m)
3. Verify total points (currently estimated at 119,864,816.52) via API if possible
4. Deploy to Vercel

Based on the tweet analysis, the calculation formula should be:
- Point Value = (FDV × Airdrop Percentage) / Total Points Supply
- User's Token Value = User's Points × Point Value

Where:
- If total airdrop is 10%, and 9% goes to point holders (1% to creators/builders), the calculation uses the point holder allocation percentage.

## Key Challenges and Analysis

1. **Points Data Source**: Need to determine how to fetch points data:
   - Check if Infrared Finance has a public API endpoint
   - Check if points are stored on-chain (smart contract)
   - May need to use a subgraph or third-party API
   - Fallback: Allow manual entry of total points with ability to update

2. **Address Input**: 
   - **SIMPLIFIED**: Users can paste a wallet address to check points
   - No wallet connection needed - just a simple input field
   - Fetch points balance via API for the entered address
   - Validate address format

3. **Technology Stack**:
   - Frontend framework (React/Next.js recommended for Vercel)
   - Simple API calls to fetch points data (no wallet libraries needed)
   - Vercel deployment configuration

4. **Calculation Logic**:
   - **CLARIFIED**: User input represents "Total Airdrop %" (default 10%)
   - Calculation uses total airdrop % directly: `Point Value = (FDV × Total Airdrop %) / Total Points`
   - Note: Based on tweet analysis, if total airdrop is 10%, typically 9% goes to point holders, but we'll use the total airdrop % as entered by user

## High-level Task Breakdown

### Phase 1: Project Setup
- [x] Initialize Next.js project with TypeScript
- [x] Set up Vercel deployment configuration
- [x] Install basic dependencies (no wallet libraries needed)
- **Success Criteria**: Project builds successfully, basic Next.js app runs locally

### Phase 2: Research & API Integration
- [x] Research Infrared Finance points API/contract endpoints
- [x] **API Integration Complete**: Implemented smart contract integration based on API docs
- [x] Created API route `/api/points` that calls contract functions
- [x] Integrated `userPointHistory` and `userEpoch` contract functions
- [x] Document data sources (contracts, APIs, queries) - see Data Sources section
- [ ] **TODO**: Need contract address and RPC URL to test
- [ ] Test address-based points fetching functionality (paste address, get points)
- **Status**: Code complete, needs configuration (contract address + RPC URL)
- **Success Criteria**: Can fetch total points and points for a given address (or confirm manual entry needed)

### Phase 3: UI Development
- [x] Create main calculator interface
- [x] Add input field for manual points entry
- [x] Add address input field with "Check Points" button
- [x] Add input fields for airdrop % (default 10%) and FDV (default $200m)
- [x] Display calculated results (point value, user's token value)
- [x] Add total points display (editable, default 119,864,816.52)
- [x] Add address validation
- [x] Modern UI with Tailwind CSS styling
- **Success Criteria**: UI is functional, all inputs work, calculations display correctly ✓

### Phase 4: Calculation Logic
- [x] Implement point value calculation: `(FDV × Airdrop %) / Total Points`
- [x] Implement user token value: `User Points × Point Value`
- [x] Handle edge cases (zero points, invalid inputs)
- [x] Add real-time calculation updates
- **Success Criteria**: Calculations match expected formulas, handle all edge cases ✓

### Phase 5: Testing & Polish
- [ ] Test with various input scenarios
- [ ] Test address lookup flow
- [ ] Verify calculations against known examples (e.g., from tweet)
- [ ] Add error handling and user feedback
- [ ] Improve UI/UX styling
- [ ] Add address validation
- **Success Criteria**: App works reliably, provides good user experience

### Phase 6: Deployment
- [ ] Configure Vercel project
- [ ] Set up environment variables if needed
- [ ] Deploy to Vercel
- [ ] Test deployed application
- **Success Criteria**: App is live on Vercel and fully functional

## Project Status Board

- [x] Phase 1: Project Setup ✓
- [~] Phase 2: Research & API Integration (Code complete, needs contract address + RPC URL)
- [x] Phase 3: UI Development ✓
- [x] Phase 4: Calculation Logic ✓
- [ ] Phase 5: Testing & Polish (needs contract config to test address lookup)
- [ ] Phase 6: Deployment

## Current Status / Progress Tracking

**Status**: Executor Mode - Phases 1, 2, 3, 4 Complete. Ready for testing and deployment.

**Clarifications Received**:
- Airdrop % input represents "Total Airdrop %" (default 10%)
- Proceed with implementation
- **NO wallet connection** - just address input field for users to paste an address

**Completed**:
- ✓ Phase 1: Next.js project initialized with TypeScript, Tailwind CSS, Vercel config
- ✓ Phase 3: Full UI with manual points input, address input, configuration fields, results display
- ✓ Phase 4: Calculation logic implemented with real-time updates

**Completed**:
- ✓ Phase 2: API integration complete with contract address and RPC URL configured

**Next Steps**: 
1. ✅ Create `.env` file with provided configuration
2. Test address lookup functionality with real wallet addresses
3. Test calculations with known examples
4. Polish UI/UX if needed
5. Deploy to Vercel

## Executor's Feedback or Assistance Requests

**API Integration Complete**: 
- ✅ **Switched to Infrared Finance Public API** (discovered via network inspection)
- ✅ API endpoints (same as their website):
  - Primary: `https://infrared.finance/api/user-balance?userAddress={address}&chainld=80094`
  - Fallback: `https://infrared.finance/api/points/user/{address}/history?chainId=80094`
- ✅ **No environment variables needed** - uses public API endpoints
- ✅ **No smart contract calls** - removed ethers.js dependency
- ✅ Code location: `app/api/points/route.ts`

**Data Sources Documentation** (per user requirement):
- **API Endpoints**: 
  - Primary: `https://infrared.finance/api/user-balance?userAddress={address}&chainld=80094`
  - Fallback: `https://infrared.finance/api/points/user/{address}/history?chainId=80094`
  - Source: Network inspection of `infrared.finance/points` page (browser dev tools)
  - Method: GET requests, returns JSON
  - Location: `app/api/points/route.ts`
  - Note: These are the same endpoints used by the official Infrared Finance website
- **Total Points**: Default value of 119,864,816.52 (editable by user)
- **Point Value Calculation**: `Point Value = (FDV × Airdrop %) / Total Points`
- **User Value Calculation**: `User Points × Point Value`
- **API Route**: `/api/points?address=0x...` (GET request)

## Lessons

- Include info useful for debugging in the program output
- Read the file before you try to edit it
- If there are vulnerabilities that appear in the terminal, run npm audit before proceeding
- Always ask before using the -force git command
- Document all data sources (contracts, APIs, SQL queries) to avoid future investigation
- Never use mock data unless specifically instructed

