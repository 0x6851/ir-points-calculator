# Infrared Finance API Functions - Summary

## Quick Summary of Each Function

### 1. `/api/user-balance` ✅
**What it does**: Gets the current points balance for a wallet address  
**Returns**: A single number (e.g., `50992.87`)  
**Use case**: Quick lookup of how many points someone has  
**Status**: Working

---

### 2. `/api/points/user/{address}` ✅
**What it does**: Gets detailed points information including rank, 24h change, and percentages  
**Returns**: Object with `points`, `rank`, `change_24h_percent`, `points_percent`, `timestamp`  
**Use case**: Displaying full user stats on leaderboard/profile  
**Status**: Working

**Example Response**:
```json
{
  "points": 215887.88,
  "rank": 46,
  "change_24h_percent": 0.0002,
  "points_percent": 0.0018,
  "timestamp": "2025-11-03T09:08:19Z"
}
```

---

### 3. `/api/points/user/{address}/history` ✅
**What it does**: Gets historical points data over time  
**Returns**: Array of `{timestamp, value}` pairs  
**Use case**: Drawing charts/graphs showing points accumulation over time  
**Status**: Working

---

### 4. Orama Search Init (Third-Party)
**What it does**: Initializes search index for finding users/addresses  
**Service**: Orama (cloud.orama.run)  
**API Key**: ⚠️ Exposed in URL: `jE2jBCECNIDItf5vhN00tw4CfTWWktHv`  
**Use case**: Powering search functionality on the website  
**Status**: Working (but third-party service)

**Security Note**: The API key is exposed, but it appears to be a public client-side key for search functionality. This is common for client-side search integrations.

---

### 5. DynamicAuth Onramps (Third-Party)
**What it does**: Gets list of fiat-to-crypto onramp services (MoonPay, Ramp, etc.)  
**Service**: DynamicAuth (app.dynamicauth.com)  
**Use case**: Enabling "buy crypto" functionality - shows users where they can purchase cryptocurrency with fiat money  
**Status**: Working (but third-party service)

**What are Onramps?**
- **Onramps** = Services that let you buy cryptocurrency with traditional money (fiat)
- Examples: MoonPay, Ramp Network, Transak, etc.
- Users can connect their wallet and buy crypto directly on the Infrared Finance website
- The endpoint returns available onramp providers for the user's wallet and chain

---

## Key Findings

1. **Two Points Endpoints**:
   - `/user-balance` → Simple number (fast lookup)
   - `/points/user/{address}` → Full details with rank and stats

2. **API Key Exposure**:
   - Orama search API key is exposed in the URL
   - This is likely intentional (public client key for search)
   - Could potentially be rate-limited if abused

3. **Third-Party Services**:
   - Orama: Search functionality
   - DynamicAuth: Onramp/fiat-to-crypto services

4. **Onramps Purpose**:
   - Allows users to buy cryptocurrency directly on the website
   - Integrates with services like MoonPay, Ramp, etc.
   - Makes it easier for new users to get started (no need to use external exchanges)

