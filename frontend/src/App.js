import React, { useState } from 'react';
import { AppBar, Tabs, Tab, Box, Typography, Container } from '@mui/material';
import NlToSql from './NlToSql';
import SqlToOrm from './SqlToOrm';
import TalkToDb from './TalkToDb';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

function App() {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Container>
      <AppBar position="static">
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, p: 2 }}>
          SQL Agent
        </Typography>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="NL to SQL" {...a11yProps(0)} />
          <Tab label="SQL to ORM" {...a11yProps(1)} />
          <Tab label="Talk to DB" {...a11yProps(2)} />
        </Tabs>
      </AppBar>
      <TabPanel value={value} index={0}>
        <NlToSql />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <SqlToOrm />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <TalkToDb />
      </TabPanel>
    </Container>
  );
}

export default App;
