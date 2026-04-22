import { useEffect }    from "react";
import { Button }       from "../ui/Button";
import { Input }        from "../ui/Input";
import { useUserForm }  from "./hooks/UseUserForm";

export function EditModal({ user, onSave, onClose }) {
    const { form, errors, handleChange, validate, setForm }
        = useUserForm();

    // Precarga los datos cuando el usuario cambia
    useEffect(() => {
        if (user) setForm({ ...user, pass: "" });
        // ↑ vaciamos pass por seguridad
    }, [user]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        onSave({ ...user, ...form });
        onClose();
    };

    if (!user) return null;

    return (

        <div className="modal-overlay">

        <div className="modal-card">
            <h2>Editar usuario</h2>

            <form onSubmit={handleSubmit}>
            <Input id="documento" name="documento" label="Documento"
                value={form.documento} onChange={handleChange}
                error={errors.documento} required
            />

            <Input
                id="pass" name="pass"
                label="Nueva contraseña (opcional)"
                type="password"
                placeholder="Dejar vacío para no cambiar"
                value={form.pass} onChange={handleChange}
            />
            <div className="flex gap-2 justify-end">
                <Button variant="ghost"   onClick={onClose}>Cancelar</Button>
                <Button type="submit" variant="primary">Guardar</Button>
            </div>
            </form>
        </div>
        </div>
    );
}