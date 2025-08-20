import { TextField, Button, InputAdornment, Grid } from "@mui/material";

import "./Login.css";
import Header from "../Layouts/header";
import PersonIcon from '@mui/icons-material/Person';
import HttpsIcon from '@mui/icons-material/Https';
import { useForm } from "react-hook-form";
import { useLogin } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import type { userLoginRequest } from "../types/user";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors } }
    = useForm();

  const navigate = useNavigate();

  const { mutate: login, isSuccess } = useLogin();

  return (
    <>
      <Header />
      <div className="center font-style">
        <div className="login-container">
          <form onSubmit={handleSubmit((data: any) => {
            login(
              {
                User: data.userName,
                Password: data.Password
              } as userLoginRequest
            );

            if (isSuccess) {
              alert("created success cookie");
            }
          })}>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <TextField
                  {...register("userName", {
                    required: "userName is required",
                    minLength: {
                      value: 4,
                      message: "min length is 4"
                    }
                  })}
                  error={!!errors["userName"]}
                  className="input"
                  id="outlined-basic"
                  label="userName"
                  variant="outlined"
                  helperText={typeof errors["userName"]?.message === "string" ? errors["userName"]?.message : ""}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon color="disabled" />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  error={!!errors["Password"]}
                  {...register("Password", {
                    required: "password is required",
                    minLength: {
                      value: 4,
                      message: "min length is 4"
                    }
                  })}
                  id="outlined-basic"
                  label="Password"
                  variant="outlined"
                  helperText={typeof errors["Password"]?.message === "string" ? errors["Password"]?.message : ""}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <HttpsIcon color="disabled" />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>
              <Grid>
                <Button type="submit" variant="contained">Submit</Button>
              </Grid >
            </Grid>
          </form>
        </div>
      </div >
    </>
  );
};

export default Login;


