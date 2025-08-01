import { Box, Button } from "@mui/material";
import { CustomizedTypography } from "../styles/styles";
import React from "react";

const Footer = () => {
  return (
    <Box display={"flex"} flexDirection={"column"}>
      <CustomizedTypography
        fontWeight={"bold"}
        fontSize={{ lg: 30, xs: 14, md: 24, sm: 18 }}
        variant="h3"
        paddingTop={10}
        textAlign={"center"}
      >
        Ready for Any Team Size
      </CustomizedTypography>
      <CustomizedTypography
        fontSize={{ lg: 24, xs: 14, md: 20, sm: 16 }}
        variant="div"
        textAlign={"center"}
        padding={4}
      >
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </CustomizedTypography>
      <Box
        display={"flex"}
        justifyContent={"center"}
        padding={5}
        margin={"auto"}
      >
        <Button
          fontSize={{ lg: 20, xs: 8, md: 17, sm: 12 }}
          variant="contained"
          color="primary"
          sx={{ mr: 2 }}
        >
          Try Coding For Free
        </Button>
        <Button
          fontSize={{ lg: 20, xs: 8, md: 17, sm: 12 }}
          variant="outlined"
          color="primary"
          sx={{ ml: 2 }}
        >
          Contact Us
        </Button>
      </Box>
    </Box>
  );
};

export default Footer;
