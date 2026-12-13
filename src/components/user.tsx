import { useEffect, useState } from "react";

interface User {
    email: String,
    name: String,
    id: number;
}

export function User() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        const controller = new AbortController();

        async function loadUsers() {
            try {
                setError(null);
                setLoading(true);
                const response = await fetch('https://jsonplaceholder.typicode.com/users', {
                    signal: controller.signal
                })
                if (!response.ok) {
                    throw new Error('response is not ok!')
                }
                const data = await response.json();
                setUsers(data);
            }
            catch (err: any) {
                if (err.name != 'AbortError') {
                    setError(err.message)
                }
            }
            finally {
                setLoading(false)
            }
        }
        loadUsers();
        return () => controller.abort();
    }, []);


    if (loading) {
        return <p>Loading...</p>
    }
    if (error) {
        return <p>{error}</p>
    }

    return (
        <div>
            {users.map((user) => (
                <div key={user.id}>
                    <p>{user.name}</p>
                    <p>{user.email}</p>
                </div>
            ))}

        </div>)
}