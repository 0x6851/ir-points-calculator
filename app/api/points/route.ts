import { NextRequest, NextResponse } from 'next/server';

// Infrared Finance API endpoints
// Based on network inspection of infrared.finance/points page
const INFRARED_API_BASE = 'https://infrared.finance/api';
const BERACHAIN_CHAIN_ID = '80094';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const address = searchParams.get('address');

  if (!address) {
    return NextResponse.json(
      { error: 'Address parameter is required' },
      { status: 400 }
    );
  }

  // Validate address format
  if (!/^0x[a-fA-F0-9]{40}$/i.test(address)) {
    return NextResponse.json(
      { error: 'Invalid address format' },
      { status: 400 }
    );
  }

  try {
    // Use the detailed points endpoint which returns the correct balance
    // This endpoint returns: {points, rank, change_24h_percent, points_percent, timestamp}
    const apiUrl = `${INFRARED_API_BASE}/points/user/${address}?chainId=${BERACHAIN_CHAIN_ID}&userAddress=${address}`;
    
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'IR-Points-Calculator/1.0'
      }
    });

    if (!response.ok) {
      // Fallback 1: Try user-balance endpoint
      const balanceUrl = `${INFRARED_API_BASE}/user-balance?userAddress=${address}&chainId=${BERACHAIN_CHAIN_ID}`;
      const balanceResponse = await fetch(balanceUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'IR-Points-Calculator/1.0'
        }
      });

      if (balanceResponse.ok) {
        const balanceData = await balanceResponse.json();
        const points = typeof balanceData === 'number' ? balanceData : 0;
        return NextResponse.json({
          address,
          points,
          source: 'user-balance-fallback'
        });
      }

      // Fallback 2: Try history endpoint
      const historyUrl = `${INFRARED_API_BASE}/points/user/${address}/history?chainId=${BERACHAIN_CHAIN_ID}`;
      const historyResponse = await fetch(historyUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'IR-Points-Calculator/1.0'
        }
      });

      if (!historyResponse.ok) {
        return NextResponse.json(
          { error: 'Failed to fetch points from Infrared Finance API', points: 0 },
          { status: historyResponse.status }
        );
      }

      const historyData = await historyResponse.json();
      
      // History endpoint returns array of {timestamp, value}
      // Get the latest (most recent) value
      if (Array.isArray(historyData) && historyData.length > 0) {
        const latest = historyData[historyData.length - 1];
        return NextResponse.json({
          address,
          points: latest.value || 0,
          source: 'history-fallback',
          timestamp: latest.timestamp
        });
      }

      return NextResponse.json(
        { error: 'No points found for this address', points: 0 },
        { status: 200 }
      );
    }

    const data = await response.json();
    
    // Points endpoint returns: {points, rank, change_24h_percent, points_percent, timestamp}
    const points = data?.points || 0;

    return NextResponse.json({
      address,
      points,
      rank: data?.rank,
      change_24h_percent: data?.change_24h_percent,
      points_percent: data?.points_percent,
      timestamp: data?.timestamp,
      source: 'points-detailed'
    });
  } catch (error: any) {
    console.error('Error fetching points from Infrared Finance API:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch points from API' },
      { status: 500 }
    );
  }
}

