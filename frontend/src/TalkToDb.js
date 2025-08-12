import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Paper, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import axios from 'axios';

const TalkToDb = () => {
    const [query, setQuery] = useState('');
    const [dbHost, setDbHost] = useState('localhost');
    const [dbPort, setDbPort] = useState('5432');
    const [dbName, setDbName] = useState('sample');
    const [dbUser, setDbUser] = useState('postgres');
    const [dbPass, setDbPass] = useState('');
    const [sql, setSql] = useState('');
    const [result, setResult] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.post('http://localhost:8000/talk-to-db/', {
                query,
                db_host: dbHost,
                db_port: dbPort,
                db_name: dbName,
                db_user: dbUser,
                db_pass: dbPass,
            });
            setSql(response.data.sql);
            setResult(response.data.result);
        } catch (err) {
            setError('An error occurred while running the query.');
        }
        setLoading(false);
    };

    return (
        <Box>
            <Typography variant="h5" gutterBottom>Talk to DB</Typography>
            <TextField label="Host" value={dbHost} onChange={(e) => setDbHost(e.target.value)} fullWidth sx={{ mb: 2 }} />
            <TextField label="Port" value={dbPort} onChange={(e) => setDbPort(e.target.value)} fullWidth sx={{ mb: 2 }} />
            <TextField label="Database" value={dbName} onChange={(e) => setDbName(e.target.value)} fullWidth sx={{ mb: 2 }} />
            <TextField label="Username" value={dbUser} onChange={(e) => setDbUser(e.target.value)} fullWidth sx={{ mb: 2 }} />
            <TextField label="Password" type="password" value={dbPass} onChange={(e) => setDbPass(e.target.value)} fullWidth sx={{ mb: 2 }} />
            <TextField
                label="Ask a question in Natural Language"
                multiline
                rows={4}
                fullWidth
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                sx={{ mb: 2 }}
            />
            <Button variant="contained" onClick={handleSubmit} disabled={loading}>
                {loading ? <CircularProgress size={24} /> : 'Run on Database'}
            </Button>
            {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
            {sql && (
                <Paper sx={{ p: 2, mt: 2 }}>
                    <Typography variant="h6">Generated SQL</Typography>
                    <pre><code>{sql}</code></pre>
                </Paper>
            )}
            {result.length > 0 && (
                <TableContainer component={Paper} sx={{ mt: 2 }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                {Object.keys(result[0]).map((key) => (
                                    <TableCell key={key}>{key}</TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {result.map((row, index) => (
                                <TableRow key={index}>
                                    {Object.values(row).map((value, i) => (
                                        <TableCell key={i}>{value}</TableCell>
                                    ))}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
};

export default TalkToDb;
