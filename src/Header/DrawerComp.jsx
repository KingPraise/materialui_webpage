import {
  Drawer,
  ListItemButton,
  List,
  ListItemText,
  IconButton,
} from "@mui/material";
import React from "react";
import MenuIcon from "@mui/icons-material/Menu";

const DrawerComp = ({ links }) => {
  const [open, setOpen] = React.useState(false);
  return (
    <React.Fragment>
      <Drawer open={open} onClose={() => setOpen(false)}>
        <List>
          {links.map((item, index) => (
            <ListItemButton onClick={() => setOpen(false)} key={index}>
              <ListItemText>{item}</ListItemText>
            </ListItemButton>
          ))}
        </List>
      </Drawer>
      <IconButton onClick={() => setOpen(true)} sx={{ marginLeft: "auto" }}>
        <MenuIcon sx={{ color: "black" }} />
      </IconButton>
    </React.Fragment>
  );
};

export default DrawerComp;
