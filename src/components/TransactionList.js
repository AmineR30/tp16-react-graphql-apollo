import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_TRANSACTIONS } from '../graphql/queries';

const TransactionList = () => {
  const { loading, error, data } = useQuery(GET_ALL_TRANSACTIONS);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error.message}</p>;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Historique des Transactions</h2>
      <div className="space-y-3">
        {data.allTransactions.map((tx) => (
          <div key={tx.id} className="border p-3 rounded">
            <p>ID: {tx.id}</p>
            <p>Type: {tx.type}</p>
            <p>Montant: {tx.montant}€</p>
            <p>Date: {tx.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
