'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [userPoints, setUserPoints] = useState<string>('');
  const [walletAddress, setWalletAddress] = useState<string>('');
  const [airdropPercent, setAirdropPercent] = useState<string>('10');
  const [fdv, setFdv] = useState<string>('200');
  const [totalPoints, setTotalPoints] = useState<string>('119864816.52');
  const [isLoadingPoints, setIsLoadingPoints] = useState(false);
  const [pointsError, setPointsError] = useState<string>('');

  // Calculate point value
  const calculatePointValue = () => {
    const total = parseFloat(totalPoints);
    const airdrop = parseFloat(airdropPercent);
    const fdvValue = parseFloat(fdv) * 1000000; // Convert millions to actual value

    if (total > 0 && airdrop > 0 && fdvValue > 0) {
      return (fdvValue * (airdrop / 100)) / total;
    }
    return 0;
  };

  // Calculate user's token value
  const calculateUserValue = () => {
    const points = parseFloat(userPoints);
    const pointValue = calculatePointValue();
    return points * pointValue;
  };

  const pointValue = calculatePointValue();
  const userValue = calculateUserValue();

  // Fetch points for wallet address
  const fetchPointsForAddress = async () => {
    if (!walletAddress.trim()) {
      setPointsError('Please enter a wallet address');
      return;
    }

    // Basic address validation (Ethereum/Berachain format)
    const trimmedAddress = walletAddress.trim();
    if (!/^0x[a-fA-F0-9]{40}$/.test(trimmedAddress)) {
      setPointsError('Invalid wallet address format');
      return;
    }

    setIsLoadingPoints(true);
    setPointsError('');

    try {
      const response = await fetch(`/api/points?address=${encodeURIComponent(trimmedAddress)}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch points');
      }

      if (data.points !== undefined) {
        setUserPoints(data.points.toString());
        setPointsError('');
      } else {
        throw new Error('Invalid response from API');
      }
    } catch (error: any) {
      setPointsError(error.message || 'Failed to fetch points. Please enter manually.');
      console.error('Error fetching points:', error);
    } finally {
      setIsLoadingPoints(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="z-10 w-full max-w-4xl">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8">
          <h1 className="text-4xl font-bold text-center mb-2 text-gray-900 dark:text-white">
            IR Points Calculator
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-4">
            Calculate the value of your Infrared Finance points
          </p>
          <p className="text-center text-sm text-gray-500 dark:text-gray-500 mb-8">
            Made by <a href="https://x.com/0x6851" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">@0x6851</a>
          </p>

          <div className="space-y-6">
            {/* Points Input Section */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Your Points
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={userPoints}
                    onChange={(e) => {
                      setUserPoints(e.target.value);
                      setPointsError('');
                    }}
                    placeholder="Enter points manually"
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Or Check Wallet Address
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={walletAddress}
                    onChange={(e) => {
                      setWalletAddress(e.target.value);
                      setPointsError('');
                    }}
                    placeholder="0x..."
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white font-mono text-sm"
                  />
                  <button
                    onClick={fetchPointsForAddress}
                    disabled={isLoadingPoints}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors"
                  >
                    {isLoadingPoints ? 'Loading...' : 'Check Points'}
                  </button>
                </div>
                {pointsError && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{pointsError}</p>
                )}
              </div>
            </div>

            {/* Configuration Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Total Airdrop %
                </label>
                <input
                  type="number"
                  value={airdropPercent}
                  onChange={(e) => setAirdropPercent(e.target.value)}
                  step="0.1"
                  min="0"
                  max="100"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Projected FDV (Millions)
                </label>
                <input
                  type="number"
                  value={fdv}
                  onChange={(e) => setFdv(e.target.value)}
                  step="1"
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Total Points
                </label>
                <input
                  type="text"
                  value={totalPoints}
                  onChange={(e) => setTotalPoints(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            {/* Results Section */}
            {(userPoints && parseFloat(userPoints) > 0) && (
              <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  Your Estimated Value
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 dark:text-gray-300">Your Points:</span>
                    <span className="font-mono font-semibold text-gray-900 dark:text-white">
                      {parseFloat(userPoints).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 dark:text-gray-300">Point Value:</span>
                    <span className="font-mono font-semibold text-gray-900 dark:text-white">
                      ${pointValue.toFixed(6)}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-blue-200 dark:border-blue-800">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        Estimated Token Value:
                      </span>
                      <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono">
                        ${userValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Info Section */}
            <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-sm text-gray-600 dark:text-gray-400">
              <p className="mb-2">
                <strong>Calculation:</strong> Point Value = (FDV × Airdrop %) / Total Points
              </p>
              <p>
                <strong>Your Value:</strong> Your Points × Point Value
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
