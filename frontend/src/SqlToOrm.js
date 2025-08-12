import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Paper, CircularProgress } from '@mui/material';
import axios from 'axios';

const SqlToOrm = () => {
    const [sql, setSql] = useState('');
    const [ormCode, setOrmCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.post('http://localhost:8000/sql-to-orm/', { sql });
            setOrmCode(response.data.orm_code);
        } catch (err) {
            setError('An error occurred while converting to ORM code.');
        }
        setLoading(false);
    };

    return (
        <Box>
            <Typography variant="h5" gutterBottom>SQL to ORM</Typography>
            <TextField
                label="Paste your SQL below"
                multiline
                rows={4}
                fullWidth
                value={sql}
                onChange={(e) => setSql(e.target.value)}
                sx={{ mb: 2 }}
            />
            <Button variant="contained" onClick={handleSubmit} disabled={loading}>
                {loading ? <CircularProgress size={24} /> : 'Convert to ORM'}
            </Button>
            {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
            {ormCode && (
                <Paper sx={{ p: 2, mt: 2 }}>
                    <Typography variant="h6">Generated ORM Code</Typography>
                    <pre><code>{ormCode}</code></pre>
                </Paper>
            )}
        </Box>
    );
};

export default SqlToOrm;
