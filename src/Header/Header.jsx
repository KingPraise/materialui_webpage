import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import ApiIcon from "@mui/icons-material/Api";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Button, Link, useTheme } from "@mui/material";
import DrawerComp from "./DrawerComp";
import GoogleIcon from "@mui/icons-material/Google";
import { CustomizedTypography } from "../styles/styles";
import EmailIcon from "@mui/icons-material/Email";

const links = ["Products", "Solutions", "Pricing", "Resources", "Company"];

const Header = () => {
  const isMatch = useMediaQuery(useTheme().breakpoints.down("md"));

  const [value, setValue] = React.useState(0);

  return (
    <AppBar sx={{ bgcolor: "transparent", boxShadow: 0, position: "static" }}>
      {isMatch ? (
        <Box display={"flex"} alignItems="center" padding={2}>
          <ApiIcon
            sx={{ color: "black", marginLeft: 2, marginTop: 1, padding: 1 }}
          />
          <CustomizedTypography
            variant="h6"
            sx={{
              color: "black",

              padding: 0.5,
              fontFamily: "fantasy",
            }}
          >
            Code Dynasty
          </CustomizedTypography>
          <DrawerComp links={links} />
        </Box>
      ) : (
        <Toolbar sx={{}}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              width: "100%",
            }}
          >
            <ApiIcon sx={{ color: "black" }} />

            <Box>
              <Tabs
                sx={{ textDecoration: "none" }}
                component={Link}
                value={value}
                onChange={(e, newValue) => setValue(newValue)}
                textColor="inherit"
                indicatorColor="primary"
              >
                {links.map((link, index) => (
                  <Tab
                    sx={{
                      fontWeight: "bold",
                      textDecoration: "none",
                      hover: {
                        textDecoration: "underline",
                        textUnderlineOffset: "5px",
                      },
                    }}
                    label={link}
                    key={index}
                  />
                ))}
              </Tabs>
            </Box>
            <Box display="flex" marginLeft={"auto"}>
              <Button sx={{ mr: 2 }} variant="outlined">
                Talk to Us
              </Button>
              <Button sx={{ ml: 2 }} variant="contained">
                Try For Free
              </Button>
            </Box>
          </Box>
        </Toolbar>
      )}
      <Box width="100%" height="100vh">
        <video
          width={"100%"}
          height="70%"
          autoPlay
          loop
          muted
          playsInline
          src="/video.mp4"
        ></video>
        <Box display="flex" width="100%">
          <CustomizedTypography
            fontSize={{ lg: 30, xs: 14, md: 24, sm: 18 }}
            margin="auto"
            variant="h4"
            color="black"
            textAlign={"center"}
          >
            Build Your Softwares Hassle Free And With Top Notch Quality
          </CustomizedTypography>
        </Box>
        <Box
          width="100%"
          display="flex"
          justifyContent={"center"}
          margin={"auto"}
          marginTop={5}
        >
          <Button
            endIcon={<EmailIcon sx={{ marginLeft: 1 }} />}
            variant="outlined"
            sx={{ mr: 3 }}
          >
            Sign Up
          </Button>
          <Button
            endIcon={<GoogleIcon />}
            color="error"
            variant="contained"
            sx={{ ml: 3 }}
          >
            Sign Up
          </Button>
        </Box>
      </Box>
    </AppBar>
  );
};

export default Header;
