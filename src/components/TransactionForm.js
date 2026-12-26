import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { ADD_TRANSACTION } from '../graphql/mutations';
import { GET_ALL_TRANSACTIONS, GET_ALL_COMPTES } from '../graphql/queries';

const TransactionForm = () => {
  const [compteId, setCompteId] = useState('');
  const [montant, setMontant] = useState('');
  const [type, setType] = useState('DEPOT');

  const [addTransaction] = useMutation(ADD_TRANSACTION, {
    refetchQueries: [{ query: GET_ALL_TRANSACTIONS }, { query: GET_ALL_COMPTES }],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addTransaction({
        variables: {
          transactionRequest: {
            compteId,
            montant: parseFloat(montant),
            type,
          },
        },
      });
      setCompteId('');
      setMontant('');
      setType('DEPOT');
    } catch (error) {
      console.error('Erreur lors de ajout de la transaction :', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow space-y-4">
      <h2 className="text-xl font-semibold">Ajouter une Transaction</h2>
      <div>
        <label className="block mb-1">ID Compte :</label>
        <input
          type="text"
          value={compteId}
          onChange={(e) => setCompteId(e.target.value)}
          required
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block mb-1">Montant :</label>
        <input
          type="number"
          value={montant}
          onChange={(e) => setMontant(e.target.value)}
          required
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block mb-1">Type :</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full border p-2 rounded"
        >
          <option value="DEPOT">Dépôt</option>
          <option value="RETRAIT">Retrait</option>
        </select>
      </div>
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
        Ajouter Transaction
      </button>
    </form>
  );
};

export default TransactionForm;
