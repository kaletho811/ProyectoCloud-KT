import { useState }         from "react";
import { RegisterForm }    from "../components/users/RegisterForm";
import { UserTable }       from "../components/users/UserTable";
import { EditModal }       from "../components/users/EditModal";
import { ConfirmDialog }   from "../components/ui/ConfirmDialog";

export function UsersPage() {
    // ── Estado global ─────────────────────────────────────
    const [users,    setUsers]    = useState([]);
    const [editUser, setEditUser] = useState(null);  // usuario en edición
    const [deleteId, setDeleteId] = useState(null);  // id a eliminar

    // ── CREATE ────────────────────────────────────────────
    const handleCreate = (newUser) =>
        setUsers((prev) => [...prev, newUser]);

    // ── UPDATE ────────────────────────────────────────────
    const handleSave = (updated) =>
        setUsers((prev) =>
        prev.map((u) => u.id === updated.id ? updated : u)
        );

    // ── DELETE ────────────────────────────────────────────
    const handleDeleteConfirm = () => {
        setUsers((prev) => prev.filter((u) => u.id !== deleteId));
        setDeleteId(null);
    };

    return (
        <div>
        {/* CREATE */}
        <RegisterForm onUserCreated={handleCreate} />

        {/* READ */}
        <UserTable
            users={users}
            onEdit={(user) => setEditUser(user)}
            onDelete={(id) => setDeleteId(id)}
        />

        {/* UPDATE — solo si hay un usuario seleccionado */}
        {editUser && (
            <EditModal
            user={editUser}
            onSave={handleSave}
            onClose={() => setEditUser(null)}
            />
        )}

        {/* DELETE — solo si hay un id seleccionado */}
        {deleteId && (
            <ConfirmDialog
            title="Eliminar usuario"
            message="Esta acción no se puede deshacer."
            onConfirm={handleDeleteConfirm}
            onCancel={() => setDeleteId(null)}
            />
        )}
        </div>
    );
}