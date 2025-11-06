# Infrared Finance Contract Addresses

This document lists the contract addresses found in the [Infrared Finance Contract Deployments](https://infrared.finance/docs/developers/contract-deployments) documentation.

## Main Contracts

- **Infrared Core Contract**: `0xb71b3DaEA39012Fb0f2B14D2a9C86da9292fC126`
  - This is likely the contract that contains the `userPointHistory` function for points tracking
  - **Use this address for `IR_POINTS_CONTRACT_ADDRESS` environment variable**

- **iBGT Token**: `0xac03CABA51e17c86c921E1f6CBFBdC91F8BB2E6b`
- **iBGT Vault**: `0x75F3Be06b02E235f6d0E7EF2D462b29739168301`
- **Bribe Collector**: `0x8d44170e120B80a7E898bFba8cb26B01ad21298C`
- **Distributor**: `0x1fAD980dfafF71E3Fdd9bef643ab2Ff2BdC4Ccd6`
- **iBERA Token**: `0x9b6761bf2397Bb5a6624a856cC84A3A14Dcd3fe5`
- **Depositor**: `0x04CddC538ea65908106416986aDaeCeFD4CAB7D7`
- **Withdrawor Lite**: `0x8c0E122960dc2E97dc0059c07d6901Dce72818E1`
- **Fee Receiver**: `0xf6a4A6aCECd5311327AE3866624486b6179fEF97`
- **wiBGT Token**: `0x4f3c10d2bc480638048fa67a7d00237a33670c1b`

## Vault Contracts

- **byUSD-HONEY Vault**: `0xbbB228B0D7D83F86e23a5eF3B1007D0100581613`
- **USDC.e-HONEY Vault**: `0x1419515d3703d8F2cc72Fa6A341685E4f8e7e8e1`
- **WBERA-HONEY PoL Vault**: `0xe2d8941dfb85435419D90397b09D18024ebeef2C`

## Verification

⚠️ **Important**: These addresses should be verified on:
- [Infrared Finance Contract Deployments](https://infrared.finance/docs/developers/contract-deployments)
- Berachain block explorer
- Infrared Finance Discord/Telegram

The `userPointHistory` function location should be confirmed by checking the contract ABI on a block explorer or consulting Infrared Finance's technical documentation.

