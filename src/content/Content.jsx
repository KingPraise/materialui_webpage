import { Box } from "@mui/material";
import React from "react";
import ContentItem from "./ContentItem";

const contentArray = [
  {
    title: "Get things done",
    description: "Manage your tasks efficiently with our intuitive interface.",
    img: "/1.jpg",
  },
  {
    title: "Stay organized",
    description:
      "Keep your projects and tasks in order with our powerful tools.",
    img: "/2.jpg",
  },
  {
    title: "Collaborate easily",
    description: "Work together with your team seamlessly on shared tasks.",
    img: "/3.jpg",
  },
];
const Content = () => {
  return (
    <Box
      bgcolor="#fbf2f2"
      display={"flex"}
      justifyContent="center"
      flexDirection="column"
      width={"100%"}
      height={"10%"}
      flexGrow={1}
      p={2}
    >
      {contentArray.map((cont, index) => (
        <ContentItem
          title={cont.title}
          description={cont.description}
          img={cont.img}
          key={index}
          swap={index % 2 === 0} // Swap every other item
        />
      ))}
    </Box>
  );
};

export default Content;
