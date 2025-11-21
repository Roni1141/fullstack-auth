import React, { useEffect, useState } from "react";
import { Button, Container, Table, Form, Card, Alert } from "react-bootstrap";
import itemService from "../services/itemService";

const Items = () => {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({ name: "", stock: "" });
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");

    // Load data items
    const loadItems = async () => {
        try {
            const data = await itemService.getItems();
            setItems(data);
        } catch (err) {
            setError("Gagal memuat data");
        }
    };

    useEffect(() => {
        loadItems();
    }, []);

    // Handle perubahan input
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // Submit form (tambah / update)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            if (editId) {
                await itemService.updateItem(editId, form);
            } else {
                await itemService.createItem(form);
            }

            resetForm();
            loadItems();
        } catch (err) {
            setError(err.response?.data?.message || "Gagal menyimpan");
        }
    };

    // Masuk mode edit
    const handleEdit = (item) => {
        setEditId(item.id);
        setForm({ name: item.name, stock: item.stock });
    };

    // Hapus item
    const handleDelete = async (id) => {
        if (!window.confirm("Yakin ingin menghapus item ini?")) return;

        try {
            await itemService.deleteItem(id);
            loadItems();
        } catch (err) {
            setError("Gagal menghapus item");
        }
    };

    // Reset form & keluar dari mode edit
    const resetForm = () => {
        setForm({ name: "", stock: "" });
        setEditId(null);
    };

    return (
        <Container className="mt-5">
            <h2 className="mb-4">Manajemen Item</h2>

            {error && <Alert variant="danger">{error}</Alert>}

            {/* Form Input */}
            <Card className="mb-4">
                <Card.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Nama Item</Form.Label>
                            <Form.Control
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />

                            <Form.Label className="mt-3">Stock</Form.Label>
                            <Form.Control
                                type="number"
                                name="stock"
                                value={form.stock}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>

                        <div className="d-flex gap-2">
                            <Button type="submit" variant="primary" className="w-100">
                                {editId ? "Update Item" : "Tambah Item"}
                            </Button>

                            {editId && (
                                <Button
                                    type="button"
                                    variant="secondary"
                                    className="w-100"
                                    onClick={resetForm}
                                >
                                    Batal
                                </Button>
                            )}
                        </div>
                    </Form>
                </Card.Body>
            </Card>

            {/* Tabel Item */}
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nama</th>
                        <th>Stock</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {items.length === 0 ? (
                        <tr>
                            <td colSpan="4" className="text-center">
                                Tidak ada item
                            </td>
                        </tr>
                    ) : (
                        items.map((item, index) => (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td>{item.name}</td>
                                <td>{item.stock}</td>
                                <td>
                                    <Button
                                        variant="warning"
                                        size="sm"
                                        className="me-2"
                                        onClick={() => handleEdit(item)}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        onClick={() => handleDelete(item.id)}
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </Table>
        </Container>
    );
};

export default Items;
