import { useState } from "react";
import { Box, Button, Card, CardContent, Typography } from "@mui/material";

const Counter = () => {
  const [count, setCount] = useState<number>(0);

  const handleIncrement = () => setCount((prev) => prev + 1);
  const handleDecrement = () => setCount((prev) => prev - 1);
  const handleReset = () => setCount(0);

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f4f6f8"
    >
      <Card sx={{ p: 1, width: 450, textAlign: "center", boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h4" fontSize={"400"} mb={4}>
            {" "}
            Counter-app
          </Typography>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={3}
          >
            <Button
              variant="contained"
              color="warning"
              onClick={handleDecrement}
            >
              <Typography variant="h4" textAlign={"center"}>
                -
              </Typography>
            </Button>
            <Typography variant="h3" fontWeight="bold" textAlign={"center"}>
              {count}
            </Typography>

            <Button variant="contained" onClick={handleIncrement}>
              <Typography variant="h4" textAlign={"center"}>
                +
              </Typography>
            </Button>
          </Box>
          <Button
            variant="outlined"
            color="error"
            fullWidth
            onClick={handleReset}
          >
            Reset
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Counter;
