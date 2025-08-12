import React, { useState } from 'react';
import { TextField, Button, Select, MenuItem, FormControl, InputLabel, Box, Typography, Paper, CircularProgress } from '@mui/material';
import axios from 'axios';

const NlToSql = () => {
    const [text, setText] = useState('');
    const [dialect, setDialect] = useState('PostgreSQL');
    const [sql, setSql] = useState('');
    const [formattedSql, setFormattedSql] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.post('http://localhost:8000/nl-to-sql/', { text, dialect });
            setSql(response.data.sql);
            setFormattedSql(response.data.formatted_sql);
        } catch (err) {
            setError('An error occurred while generating the SQL.');
        }
        setLoading(false);
    };

    return (
        <Box>
            <Typography variant="h5" gutterBottom>Natural Language to SQL</Typography>
            <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel id="dialect-select-label">SQL Dialect</InputLabel>
                <Select
                    labelId="dialect-select-label"
                    id="dialect-select"
                    value={dialect}
                    label="SQL Dialect"
                    onChange={(e) => setDialect(e.target.value)}
                >
                    <MenuItem value="PostgreSQL">PostgreSQL</MenuItem>
                    <MenuItem value="MySQL">MySQL</MenuItem>
                    <MenuItem value="SQLite">SQLite</MenuItem>
                </Select>
            </FormControl>
            <TextField
                label="Enter your natural language instruction"
                multiline
                rows={4}
                fullWidth
                value={text}
                onChange={(e) => setText(e.target.value)}
                sx={{ mb: 2 }}
            />
            <Button variant="contained" onClick={handleSubmit} disabled={loading}>
                {loading ? <CircularProgress size={24} /> : 'Generate SQL'}
            </Button>
            {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
            {sql && (
                <Paper sx={{ p: 2, mt: 2 }}>
                    <Typography variant="h6">Generated SQL</Typography>
                    <pre><code>{sql}</code></pre>
                </Paper>
            )}
            {formattedSql && (
                <Paper sx={{ p: 2, mt: 2 }}>
                    <Typography variant="h6">Formatted SQL</Typography>
                    <pre><code>{formattedSql}</code></pre>
                </Paper>
            )}
        </Box>
    );
};

export default NlToSql;
