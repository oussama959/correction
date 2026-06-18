import React from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { makeUserAdmin, removeAdmin, deleteUser, getAllUsers } from "../../api"; // Importez les fonctions API nécessaires à partir de votre fichier API

const UserAdminPage = () => {
  const queryClient = useQueryClient();
  const { data: users } = useQuery("users", getAllUsers); // Utilisez la fonction de requête pour obtenir tous les utilisateurs

  const makeUserAdminMutation = useMutation(makeUserAdmin, {
  onSuccess: () => {
      queryClient.invalidateQueries("users");
    },
  });

  const removeAdminMutation = useMutation(removeAdmin, {
    onSuccess: () => {
      queryClient.invalidateQueries("users");
    },
  });

  const deleteUserMutation = useMutation(deleteUser, {
    onSuccess: () => {
      queryClient.invalidateQueries("users");
    },
  });

  const handleMakeAdmin = (userId) => {
    makeUserAdminMutation.mutate(userId); // Appeler la fonction de mutation pour rendre un utilisateur administrateur
  };

  const handleRemoveAdmin = (userId) => {
    removeAdminMutation.mutate(userId); // Appeler la fonction de mutation pour supprimer les privilèges d'administrateur d'un utilisateur
  };

  const handleDeleteUser = (userId) => {
    deleteUserMutation.mutate(userId); // Appeler la fonction de mutation pour supprimer un utilisateur
  };


        return (
          <div className="conjugaison-container">
            <h1>User and Admin Management</h1>
      {  users && (
        <table>
          <thead>
            <tr>
              <th>email</th>
              <th>Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.email}</td>
                <td>{user.name}</td>
                
                <td>
                  {user.isAdmin === false ? (
                    <button onClick={() => handleMakeAdmin(user.id)}>
                      Make Admin
                    </button>
                  ) :  (
                    <button onClick={() => handleRemoveAdmin(user.id)}>
                      Remove Admin
                    </button>
                  )}
                  <button onClick={() => handleDeleteUser(user.id)}>
                    Delete User
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )} 
    </div>
  );
};

export default UserAdminPage;
