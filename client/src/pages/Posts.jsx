import React, { useEffect, useState } from "react";
import { Container, Card, Form, Button, Table, Alert } from "react-bootstrap";
import { postService } from "../services/postService";

const Posts = () => {
    const [posts, setPosts] = useState([]);
    const [form, setForm] = useState({ title: "", content: "" });
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");

    // Load all posts
    const loadPosts = async () => {
        try {
            const res = await postService.getAll();
            setPosts(res.data);
        } catch (err) {
            setError("Gagal memuat data");
        }
    };

    useEffect(() => {
        loadPosts();
    }, []);

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            if (editId) {
                await postService.update(editId, form);
            } else {
                await postService.create(form);
            }

            resetForm();
            loadPosts();
        } catch (err) {
            setError("Gagal menyimpan data");
        }
    };

    // Edit data
    const handleEdit = (post) => {
        setEditId(post.id);
        setForm({ title: post.title, content: post.content });
    };

    // Delete post
    const handleDelete = async (id) => {
        if (!window.confirm("Yakin hapus?")) return;

        try {
            await postService.delete(id);
            loadPosts();
        } catch {
            setError("Gagal menghapus");
        }
    };

    // Reset form
    const resetForm = () => {
        setForm({ title: "", content: "" });
        setEditId(null);
    };

    return (
        <Container className="mt-5">
            <h2 className="mb-4">Manajemen Post</h2>

            {error && <Alert variant="danger">{error}</Alert>}

            {/* FORM */}
            <Card className="mb-4">
                <Card.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group>
                            <Form.Label>Judul</Form.Label>
                            <Form.Control
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={(e) =>
                                    setForm({ ...form, title: e.target.value })
                                }
                                required
                            />

                            <Form.Label className="mt-3">Konten</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                name="content"
                                value={form.content}
                                onChange={(e) =>
                                    setForm({ ...form, content: e.target.value })
                                }
                                required
                            />
                        </Form.Group>

                        {/* Jarak tambahan antara konten dan tombol */}
                        <div className="d-flex gap-2 mt-3">
                            <Button type="submit" variant="primary" className="w-100">
                                {editId ? "Update Post" : "Tambah Post"}
                            </Button>

                            {editId && (
                                <Button
                                    type="button"
                                    variant="secondary"
                                    className="w-100"
                                    onClick={resetForm}
                                >
                                    Reset
                                </Button>
                            )}
                        </div>
                    </Form>
                </Card.Body>
            </Card>

            {/* TABEL */}
            <Table bordered striped hover>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Judul</th>
                        <th>Konten</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {posts.length === 0 ? (
                        <tr>
                            <td colSpan="4" className="text-center">
                                Tidak ada post
                            </td>
                        </tr>
                    ) : (
                        posts.map((post, idx) => (
                            <tr key={post.id}>
                                <td>{idx + 1}</td>
                                <td>{post.title}</td>
                                <td>{post.content}</td>
                                <td>
                                    <Button
                                        variant="warning"
                                        size="sm"
                                        onClick={() => handleEdit(post)}
                                    >
                                        Edit
                                    </Button>

                                    <Button
                                        variant="danger"
                                        size="sm"
                                        className="ms-2"
                                        onClick={() => handleDelete(post.id)}
                                    >
                                        Hapus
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

export default Posts;
