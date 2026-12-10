import React, { useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import "./App.css";

const orders = [
  { id: "ORD001", customer: "Rahul Sharma", category: "Electronics", amount: 25000, status: "Completed", date: "2026-12-01" },
  { id: "ORD002", customer: "Priya Das", category: "Fashion", amount: 3500, status: "Processing", date: "2026-12-02" },
  { id: "ORD003", customer: "Amit Roy", category: "Electronics", amount: 18000, status: "Pending", date: "2026-12-03" },
  { id: "ORD004", customer: "Sneha Paul", category: "Beauty", amount: 2200, status: "Completed", date: "2026-12-04" },
  { id: "ORD005", customer: "Rohan Sen", category: "Fashion", amount: 4500, status: "Cancelled", date: "2026-12-05" },
  { id: "ORD006", customer: "Ananya Roy", category: "Beauty", amount: 1500, status: "Processing", date: "2026-12-06" },
  { id: "ORD007", customer: "Arjun Das", category: "Electronics", amount: 32000, status: "Completed", date: "2026-12-07" },
  { id: "ORD008", customer: "Riya Sen", category: "Fashion", amount: 2800, status: "Pending", date: "2026-12-08" },
  { id: "ORD009", customer: "Karan Bose", category: "Beauty", amount: 1900, status: "Completed", date: "2026-12-09" },
  { id: "ORD010", customer: "Meera Roy", category: "Electronics", amount: 15000, status: "Processing", date: "2026-12-10" },
];

const statusColors = {
  Completed: "#16a34a",
  Processing: "#2563eb",
  Pending: "#f59e0b",
  Cancelled: "#ef4444",
};

function App() {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Filter orders

  const filteredOrders = orders.filter((order) => {
    const categoryMatch =
      category === "All" || order.category === category;

    const statusMatch =
      status === "All" || order.status === status;

    const startMatch =
      !startDate || order.date >= startDate;

    const endMatch =
      !endDate || order.date <= endDate;

    return categoryMatch && statusMatch && startMatch && endMatch;
  });

  // Dashboard calculations

  const revenue = filteredOrders
    .filter((order) => order.status === "Completed")
    .reduce((total, order) => total + order.amount, 0);

  const sales = filteredOrders.length;

  const totalOrders = filteredOrders.length;

  const customers = new Set(
    filteredOrders.map((order) => order.customer)
  ).size;

  // Line chart data

  const trendData = filteredOrders.map((order) => ({
    date: order.date.slice(5),
    revenue: order.status === "Completed" ? order.amount : 0,
    sales: order.amount,
  }));

  // Pie chart data

  const pieData = [
    { name: "Completed", value: filteredOrders.filter(o => o.status === "Completed").length },
    { name: "Processing", value: filteredOrders.filter(o => o.status === "Processing").length },
    { name: "Pending", value: filteredOrders.filter(o => o.status === "Pending").length },
    { name: "Cancelled", value: filteredOrders.filter(o => o.status === "Cancelled").length },
  ];

  const pieColors = [
    "#16a34a",
    "#2563eb",
    "#f59e0b",
    "#ef4444",
  ];

  return (
    <div className="dashboard">

      {/* Header */}

      <div className="header">
        <div>
          <Typography variant="h4" fontWeight="bold">
            Analytics Dashboard
          </Typography>

          <Typography color="text.secondary">
            Order Management System Overview
          </Typography>
        </div>

        <div className="header-label">
          Admin Dashboard
        </div>
      </div>

      {/* Filters */}

      <Card className="filter-card">
        <CardContent>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            Filter Orders
          </Typography>

          <div className="filters">

            <div>
              <Typography variant="body2">Start Date</Typography>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div>
              <Typography variant="body2">End Date</Typography>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>

            <FormControl size="small">
              <InputLabel>Category</InputLabel>

              <Select
                value={category}
                label="Category"
                onChange={(e) => setCategory(e.target.value)}
              >
                <MenuItem value="All">All Categories</MenuItem>
                <MenuItem value="Electronics">Electronics</MenuItem>
                <MenuItem value="Fashion">Fashion</MenuItem>
                <MenuItem value="Beauty">Beauty</MenuItem>
              </Select>
            </FormControl>

            <FormControl size="small">
              <InputLabel>Status</InputLabel>

              <Select
                value={status}
                label="Status"
                onChange={(e) => setStatus(e.target.value)}
              >
                <MenuItem value="All">All Status</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
                <MenuItem value="Processing">Processing</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>

            <button
              className="reset-btn"
              onClick={() => {
                setCategory("All");
                setStatus("All");
                setStartDate("");
                setEndDate("");
              }}
            >
              Reset Filters
            </button>

          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}

      <Grid container spacing={3} className="summary-grid">

        <Grid item xs={12} sm={6} md={3}>
          <Card className="summary-card purple">
            <CardContent>
              <Typography>Revenue</Typography>
              <Typography variant="h4" fontWeight="bold">
                ₹{revenue.toLocaleString("en-IN")}
              </Typography>
              <Typography variant="body2">
                Completed orders
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card className="summary-card blue">
            <CardContent>
              <Typography>Sales</Typography>
              <Typography variant="h4" fontWeight="bold">
                {sales}
              </Typography>
              <Typography variant="body2">
                Total filtered sales
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card className="summary-card green">
            <CardContent>
              <Typography>Orders</Typography>
              <Typography variant="h4" fontWeight="bold">
                {totalOrders}
              </Typography>
              <Typography variant="body2">
                Total orders
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card className="summary-card orange">
            <CardContent>
              <Typography>Customers</Typography>
              <Typography variant="h4" fontWeight="bold">
                {customers}
              </Typography>
              <Typography variant="body2">
                Unique customers
              </Typography>
            </CardContent>
          </Card>
        </Grid>

      </Grid>

      {/* Charts */}

      <div className="charts">

        {/* Line Chart */}

        <Card className="chart-card">
          <CardContent>
            <Typography variant="h6" fontWeight="bold">
              Revenue / Sales Trend
            </Typography>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="date" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#7c3aed"
                  strokeWidth={3}
                  name="Revenue"
                />

                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#2563eb"
                  strokeWidth={3}
                  name="Sales Amount"
                />

              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart */}

        <Card className="chart-card">
          <CardContent>
            <Typography variant="h6" fontWeight="bold">
              Order Status
            </Typography>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>

                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={pieColors[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />

              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

      </div>

      {/* Recent Orders */}

      <Card className="orders-card">

        <CardContent>

          <Typography variant="h6" fontWeight="bold" mb={2}>
            Recent Orders
          </Typography>

          <TableContainer>
            <Table>

              <TableHead>
                <TableRow>
                  <TableCell>Order ID</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>

                {filteredOrders
                  .slice()
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .map((order) => (

                    <TableRow key={order.id}>

                      <TableCell>{order.id}</TableCell>

                      <TableCell>{order.customer}</TableCell>

                      <TableCell>{order.category}</TableCell>

                      <TableCell>
                        ₹{order.amount.toLocaleString("en-IN")}
                      </TableCell>

                      <TableCell>{order.date}</TableCell>

                      <TableCell>
                        <Chip
                          label={order.status}
                          size="small"
                          sx={{
                            backgroundColor: statusColors[order.status],
                            color: "white",
                            fontWeight: "bold",
                          }}
                        />
                      </TableCell>

                    </TableRow>

                  ))}

                {filteredOrders.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      No orders found.
                    </TableCell>
                  </TableRow>
                )}

              </TableBody>

            </Table>
          </TableContainer>

        </CardContent>
      </Card>

      {/* Footer */}

      <footer>
        © 2026 Order Management Dashboard | Developed by Avantika
      </footer>

    </div>
  );
}

export default App;
