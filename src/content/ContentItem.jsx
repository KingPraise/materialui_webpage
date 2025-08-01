import { Box } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { CustomizedTypography } from "../styles/styles";
import React from "react";

const ContentItem = ({ title, description, img, swap }) => {
  const isMatch = useMediaQuery(useTheme().breakpoints.down("md"));

  return (
    <Box
      bgcolor={!swap && "#fff"}
      display={"flex"}
      padding={10}
      flexDirection={isMatch ? "column" : "row"}
      
      justifyContent={"space-between"}
      alignItems={"center"}
    >
      {swap ? (
        <>
          <Box>
            <CustomizedTypography
              fontSize={{ lg: 30, xs: 14, md: 24, sm: 18 }}
              color="#734950"
              padding={3}
              variant="h3"
              fontWeight={700}
            >
              {title}
            </CustomizedTypography>
            <CustomizedTypography
              fontSize={{ lg: 20, xs: 12, md: 16, sm: 14 }}
              color="#734950"
              padding={3}
              variant="caption"
              fontWeight={500}
            >
              {description}
            </CustomizedTypography>
          </Box>
          <img
            src={img}
            alt={title}
            loading="lazy"
            width={isMatch ? "100%" : "50%"}
            style={{
              boxShadow: "10px 10px 20px #ccc",
              borderRadius: "20px",
              marginLeft: "10%",
              height: "300px",
            }}
          />
        </>
      ) : (
        <>
          <img
            src={img}
            alt={title}
            loading="lazy"
            width={isMatch ? "100%" : "50%"}
            style={{
              boxShadow: "10px 10px 20px #ccc",
              borderRadius: "20px",
              marginRight: "10%",
              height: "300px",
            }}
          />
          <Box>
            <CustomizedTypography
              fontSize={{ lg: 30, xs: 14, md: 24, sm: 18 }}
              color="#734950"
              padding={3}
              variant="h3"
              fontWeight={700}
            >
              {title}
            </CustomizedTypography>
            <CustomizedTypography
              fontSize={{ lg: 20, xs: 12, md: 16, sm: 14 }}
              color="#734950"
              padding={3}
              variant="caption"
              fontWeight={500}
            >
              {description}
            </CustomizedTypography>
          </Box>
        </>
      )}
    </Box>
  );
};

export default ContentItem;
