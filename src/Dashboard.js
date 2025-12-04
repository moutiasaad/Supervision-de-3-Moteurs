// Dashboard.js
import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  CircularProgress,
  Alert,
} from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  WiThermometer,
  WiHumidity,
  WiStrongWind,
  WiDaySunny,
} from "react-icons/wi";
import { database } from "./firebase";
import { ref, onValue } from "firebase/database";

// -------------------- UI STYLES --------------------
const containerStyle = {
  padding: "26px",
  background: "#f5f7fb",
  minHeight: "100vh",
};

const sectionTitle = {
  fontWeight: 700,
  marginBottom: "25px",
  fontSize: "1.9rem",
};

const blockTitle = {
  fontWeight: 600,
  marginBottom: "15px",
  fontSize: "1.3rem",
  color: "#444",
};

const cardStyle = {
  borderRadius: "14px",
  background: "#ffffff",
  border: "1px solid #e8e8e8",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
};

// -------------------- STAT CARD COMPONENT --------------------
const StatCard = ({ title, value, unit, icon, color }) => (
  <Card sx={{ ...cardStyle, borderLeft: `6px solid ${color}` }}>
    <CardContent>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography sx={{ opacity: 0.65 }}>{title}</Typography>
          <Typography sx={{ fontSize: "1.9rem", fontWeight: 700 }}>
            {value ?? "-"}{" "}
            <span style={{ fontSize: "1rem", opacity: 0.6 }}>{unit}</span>
          </Typography>
        </Box>
        <Box sx={{ fontSize: "2.4rem", color }}>{icon}</Box>
      </Box>
    </CardContent>
  </Card>
);

// -------------------- MAIN DASHBOARD --------------------
const Dashboard = () => {
  const [motorData, setMotorData] = useState(null);
  const [diagData, setDiagData] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const motorRef = ref(database, "motors/motor1/sensor_data");
    const diagRef = ref(database, "motors/motor1/data");

    // MOTOR DATA
    onValue(motorRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setMotorData(data);
        setHistory((prev) => [
          ...prev.slice(-19),
          { ...data, timestamp: data.timestamp },
        ]);
      }
    });

    // DIAGNOSTICS
    onValue(diagRef, (snapshot) => {
      const d = snapshot.val();
      setDiagData(d || null);
    });
  }, []);

  if (!motorData) {
    return (
      <Box sx={containerStyle}>
        <Alert severity="info">Aucune donnée moteur disponible…</Alert>
      </Box>
    );
  }

  return (
    <Box sx={containerStyle}>
      <Typography sx={sectionTitle}>
        📊 Tableau de Bord – Surveillance Moteur & Diagnostic IoT
      </Typography>

      {/* -------------------- MOTOR SECTION -------------------- */}
      <Typography sx={blockTitle}>🛠️ Données Moteur</Typography>
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Température Moteur"
            value={motorData.motor_temperature}
            unit="°C"
            icon={<WiThermometer />}
            color="#ff4d4f"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Vibration"
            value={motorData.vibration}
            unit="m/s²"
            icon={<WiStrongWind />}
            color="#36cfc9"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Courant"
            value={motorData.current}
            unit="A"
            icon={<WiDaySunny />}
            color="#40a9ff"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Temp. Ambiante"
            value={motorData.ambient_temperature}
            unit="°C"
            icon={<WiThermometer />}
            color="#faad14"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Humidité"
            value={motorData.humidity}
            unit="%"
            icon={<WiHumidity />}
            color="#9254de"
          />
        </Grid>
      </Grid>

      {/* -------------------- DIAGNOSTICS SECTION -------------------- */}
      <Typography sx={blockTitle}>🧪 Diagnostic Système ESP32</Typography>

      {!diagData ? (
        <Alert severity="info">Aucune donnée de diagnostic disponible</Alert>
      ) : (
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Température CPU"
              value={diagData.cpu_temperature}
              unit="°C"
              icon={<WiThermometer />}
              color="#ff7a45"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Vibration ESP"
              value={diagData.esp_vibration}
              unit="m/s²"
              icon={<WiStrongWind />}
              color="#00bcd4"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Courant ESP"
              value={diagData.esp_current}
              unit="A"
              icon={<WiDaySunny />}
              color="#69c0ff"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Brown-out Level"
              value={diagData.brownout_level}
              unit=""
              icon={<WiDaySunny />}
              color="#ffd666"
            />
          </Grid>
        </Grid>
      )}

      {/* -------------------- HISTORY CHARTS -------------------- */}
      <Typography sx={blockTitle}>📈 Historique</Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={cardStyle}>
            <CardContent>
              <Typography sx={{ fontWeight: 600, mb: 2 }}>
                Température & Courant
              </Typography>

              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={history}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
                  <XAxis dataKey="timestamp" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    strokeWidth={3}
                    dataKey="motor_temperature"
                    stroke="#ff4d4f"
                  />
                  <Line
                    type="monotone"
                    strokeWidth={3}
                    dataKey="current"
                    stroke="#40a9ff"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={cardStyle}>
            <CardContent>
              <Typography sx={{ fontWeight: 600, mb: 2 }}>
                Vibration & Humidité
              </Typography>

              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={history}>
                  <CartesianGrid stroke="#ddd" strokeDasharray="3 3" />
                  <XAxis dataKey="timestamp" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    strokeWidth={3}
                    dataKey="vibration"
                    stroke="#36cfc9"
                  />
                  <Line
                    type="monotone"
                    strokeWidth={3}
                    dataKey="humidity"
                    stroke="#9254de"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
