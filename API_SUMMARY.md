# Infrared Finance API - Quick Reference

## Working Endpoints ✅

### 1. User Balance
**Get current points for an address**

```
GET /api/user-balance?userAddress={address}&chainId=80094
```

**Response**: Direct number
```json
50992.868759016455
```

**Example**:
```bash
curl "https://infrared.finance/api/user-balance?userAddress=0x90F15E09B8Fb5BC080B968170C638920Db3A3446&chainId=80094"
```

---

### 2. Points History
**Get historical points data (for charts)**

```
GET /api/points/user/{address}/history?chainId=80094
```

**Response**: Array of timestamp/value pairs
```json
[
  {"timestamp": 1738879601000, "value": 5.12},
  {"timestamp": 1738886853000, "value": 11.45},
  ...
]
```

**Example**:
```bash
curl "https://infrared.finance/api/points/user/0x90F15E09B8Fb5BC080B968170C638920Db3A3446/history?chainId=80094"
```

---

## Non-Working Endpoints ❌

- `/api/history?chainId=80094` → 404
- `/api/onramps?walletAddress={address}` → 404
- `/api/init?api-key=...` → Not tested (likely third-party)

---

## Important Notes

1. **Parameter Name**: Always use `chainId` (not `chainld`)
   - ✅ Correct: `?chainId=80094`
   - ❌ Wrong: `?chainld=80094` → Returns `{"error":"Missing chainId"}`

2. **Chain ID**: Berachain = `80094`

3. **Address Format**: `0x` + 40 hex characters

4. **Response Types**:
   - User Balance: Direct number (not an object)
   - History: Array of objects

---

## Full Documentation

See `INFRARED_API_DOCUMENTATION.md` for complete details.

