'use client';

import React, { useEffect, useState } from 'react';

/**
 * Match backend response structure
 */
interface AccountResponse {
  data: string;
}

export default function AccountPage() {
  const [account, setAccount] = useState<AccountResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAccount = async () => {
      try {
        const response = await fetch('/account/api/v1/accounts');

        if (!response.ok) {
          throw new Error('Failed to fetch account');
        }

        const result: AccountResponse = await response.json();
        setAccount(result);
      } catch (err) {
        setError('Cannot load account data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAccount();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Account Information</h1>
      <p>
        <strong>Data:</strong> {account?.data}
      </p>
    </div>
  );
}
