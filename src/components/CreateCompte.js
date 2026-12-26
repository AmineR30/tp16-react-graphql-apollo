import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_COMPTE } from '../graphql/mutations';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CreateCompte = () => {
  const [solde, setSolde] = useState('');
  const [type, setType] = useState('COURANT');

  const [saveCompte] = useMutation(SAVE_COMPTE, {
    refetchQueries: [{ query: GET_ALL_COMPTES }],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await saveCompte({
        variables: {
          compte: {
            solde: parseFloat(solde),
            type,
          },
        },
      });
      setSolde('');
      setType('COURANT');
    } catch (error) {
      console.error('Erreur lors de la création du compte :', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow space-y-4">
      <h2 className="text-xl font-semibold">Créer un Compte</h2>
      <div>
        <label className="block mb-1">Solde :</label>
        <input
          type="number"
          value={solde}
          onChange={(e) => setSolde(e.target.value)}
          required
          placeholder="Entrez le solde initial"
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block mb-1">Type :</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
          className="w-full border p-2 rounded"
        >
          <option value="COURANT">Courant</option>
          <option value="EPARGNE">Épargne</option>
        </select>
      </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Créer un compte
      </button>
    </form>
  );
};

export default CreateCompte;
