# Infrared Finance API Documentation

This document maps out all API endpoints discovered from network inspection of `infrared.finance/points` page.

## Base URL
```
https://infrared.finance/api
```

## Endpoints

### 1. User Balance
**Endpoint**: `/user-balance`  
**Method**: `GET`  
**Description**: Fetches the current points balance for a user address

**Query Parameters**:
- `userAddress` (string, required): Wallet address (0x...)
- `chainId` (string, required): Chain ID (e.g., "80094" for Berachain)
  - **Note**: Must be `chainId` (not `chainld` - that was a typo in network inspection)

**Example Request**:
```
GET https://infrared.finance/api/user-balance?userAddress=0x90F15E09B8Fb5BC080B968170C638920Db3A3446&chainId=80094
```

**Response**: Direct number (JSON number, not an object)
```json
50992.868759016455
```

**Error Response** (if chainId missing):
```json
{"error":"Missing chainId"}
```

**Status Code**: `200 OK`

**Headers**:
- `Content-Type: application/json`
- `Server: Vercel`

---

### 2. Points (Detailed)
**Endpoint**: `/points/user/{address}`  
**Method**: `GET`  
**Description**: Fetches detailed points information including rank, 24h change, and percentage

**Path Parameters**:
- `address` (string, required): Wallet address (0x...)

**Query Parameters**:
- `chainId` (string, required): Chain ID (e.g., "80094" for Berachain)
- `userAddress` (string, optional): Wallet address (duplicate of path parameter)

**Example Request**:
```
GET https://infrared.finance/api/points/user/0x90F15E09B8Fb5BC080B968170C638920Db3A3446?chainId=80094&userAddress=0x90F15E09B8Fb5BC080B968170C638920Db3A3446
```

**Response Format**:
```json
{
  "change_24h_percent": 0.00020291691401294395,
  "points": 215887.88393868538,
  "points_percent": 0.001801094684840375,
  "rank": 46,
  "timestamp": "2025-11-03T09:08:19Z"
}
```

**Response Fields**:
- `points` (number): Total points for the user
- `rank` (number): User's rank in the leaderboard
- `change_24h_percent` (number): Percentage change in points over 24 hours
- `points_percent` (number): User's points as percentage of total points
- `timestamp` (string): ISO 8601 timestamp of when data was recorded

**Status Code**: `200 OK`

---

### 3. Points History
**Endpoint**: `/points/user/{address}/history`  
**Method**: `GET`  
**Description**: Fetches historical points data for a user (used for charts/graphs)

**Path Parameters**:
- `address` (string, required): Wallet address (0x...)

**Query Parameters**:
- `chainId` (string, required): Chain ID (e.g., "80094" for Berachain)

**Example Request**:
```
GET https://infrared.finance/api/points/user/0x90F15E09B8Fb5BC080B968170C638920Db3A3446/history?chainId=80094
```

**Response Format**: Array of timestamp/value pairs
```json
[
  {
    "timestamp": 1738879601000,
    "value": 5.120326533508767
  },
  {
    "timestamp": 1738886853000,
    "value": 11.45018117768279
  },
  {
    "timestamp": 1738908760000,
    "value": 34.62048824204155
  }
]
```

**Notes**:
- Timestamps are in milliseconds since epoch
- Values are floating-point numbers representing points
- Array is sorted chronologically (oldest to newest)
- Latest entry (last in array) represents most recent points value

**Status Code**: `200 OK`

**Headers**:
- `Content-Type: application/json`
- `Server: Vercel`
- `X-Matched-Path: /api/points/user/[address]/history`

**Notes**: 
- Returns array of timestamp/value pairs
- Used to populate the "Last 3 months" graph on the points page
- Latest entry represents most recent points value

---

### 4. API Initialization (Orama Search)
**Endpoint**: `https://cloud.orama.run/v1/indexes/infrared-r4dl0w/init`  
**Method**: `GET`  
**Description**: Initializes Orama search index for Infrared Finance

**Query Parameters**:
- `api-key` (string, required): Orama API key

**Example Request**:
```
GET https://cloud.orama.run/v1/indexes/infrared-r4dl0w/init?api-key=jE2jBCECNIDItf5vhN00tw4CfTWWktHv
```

**API Key Exposure**: ⚠️ **YES** - The API key `jE2jBCECNIDItf5vhN00tw4CfTWWktHv` is exposed in the URL query parameter

**Purpose**: 
- This is for **Orama**, a search engine service (not directly Infrared Finance API)
- Used to initialize/search the "infrared-r4dl0w" index
- Likely used for searching users, addresses, or points data on the Infrared Finance website
- The API key is a public client key for the Orama service (not a secret server key)

**Security Note**: 
- While the key is exposed, it appears to be a public client-side key for the search service
- This is common for client-side search integrations where the key is meant to be public
- However, it could potentially be abused for API rate limiting or quota issues

---

### 5. Onramps (DynamicAuth)
**Endpoint**: `https://app.dynamicauth.com/api/v0/sdk/{sdk-id}/onramps`  
**Method**: `GET`  
**Description**: Fetches available fiat-to-crypto onramp services for a wallet

**Path Parameters**:
- `sdk-id` (string, required): DynamicAuth SDK identifier (UUID format)

**Query Parameters**:
- `walletAddress` (string, required): Wallet address (0x...)
- `chain` (string, required): Chain identifier (e.g., "evm" for EVM-compatible chains)
- `includeDisabled` (boolean, optional): Include disabled onramp services (default: false)

**Example Request**:
```
GET https://app.dynamicauth.com/api/v0/sdk/813f6641-bb72-4dcb-a6b0-74a73283fc67/onramps?walletAddress=0x90F15E09B8Fb5BC080B968170C638920Db3A3446&chain=evm&includeDisabled=true
```

**Request Payload**:
```json
{"onramps": []}
```

**Response**: Array of onramp service objects (structure TBD)

**Purpose**: 
- **Onramps** are services that allow users to convert fiat currency (USD, EUR, etc.) into cryptocurrency
- This endpoint provides a list of available onramp providers (like MoonPay, Ramp, etc.) that users can use to buy crypto
- The SDK ID (`813f6641-bb72-4dcb-a6b0-74a73283fc67`) identifies the Infrared Finance application in DynamicAuth's system
- This is a third-party service integration, not part of Infrared Finance's core API

**Notes**:
- This is a **DynamicAuth** service, not directly Infrared Finance
- Used to enable "buy crypto" functionality on the website
- The empty `{"onramps": []}` payload suggests it might be a POST request or the payload structure is different

---

### 5. History (General)
**Endpoint**: `/history`  
**Method**: `GET`  
**Status**: `404 Not Found`

**Notes**: 
- Returns 404 - not a public API endpoint
- May be internal or require authentication
- Different from user-specific history endpoint

---

## Common Patterns

### Chain ID
- **Berachain**: `80094`
- **Important**: Always use `chainId` (not `chainld`) - the network inspection showed "chainld" but that was a typo/display issue
- Using `chainld` will return: `{"error":"Missing chainId"}`

### Address Format
- Ethereum/Berachain format: `0x` followed by 40 hexadecimal characters
- Example: `0x90F15E09B8Fb5BC080B968170C638920Db3A3446`

### Response Headers
All endpoints appear to return:
- `Content-Type: application/json`
- `Server: Vercel`
- `X-Matched-Path`: Shows the matched route pattern (for Next.js routing)

---

## Implementation Notes

### Current Implementation
Our app (`app/api/points/route.ts`) uses:
1. **Primary**: `/user-balance` endpoint (returns direct number)
2. **Fallback**: `/points/user/{address}/history` endpoint (extracts latest value from array)

### Response Parsing
**User Balance Endpoint**:
- Returns: Direct number (e.g., `50992.868759016455`)
- No parsing needed - use value directly

**History Endpoint** (fallback):
- Returns: Array of `{timestamp, value}` objects
- Extract latest: `array[array.length - 1].value`

### Error Handling
- If primary endpoint fails, automatically tries fallback
- Returns `points: 0` if no data found
- Handles network errors gracefully

---

## Testing

To test these endpoints, you can use:

```bash
# User Balance
curl "https://infrared.finance/api/user-balance?userAddress=0x90F15E09B8Fb5BC080B968170C638920Db3A3446&chainld=80094"

# Points History
curl "https://infrared.finance/api/points/user/0x90F15E09B8Fb5BC080B968170C638920Db3A3446/history?chainId=80094"
```

---

## Unknown Endpoints

The following endpoints were seen in network requests but need further investigation:
- Address-based requests (e.g., `0x90F15E09B8Fb5BC080B9...`) - may be aliases or redirects
- Various asset requests (SVG files, images)

---

## Updates

- **2025-11-06**: Initial documentation based on network inspection
- Endpoints discovered from `infrared.finance/points` page network tab
- Response structures need verification through actual API calls

