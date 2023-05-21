import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";
import { useEffect } from "react";
import Button from "@mui/material/Button";
import styles from "./styles/notfound.module.css";

const Demo = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
}));

export default function InteractiveList({
  handleConjugaisonToggle,
  handleGrammaireToggle,
  handleOrthographeToggle,
  handleVocabulaireToggle,
  passParameter,
  itemDeleted,
}) {
  useEffect(() => {
    const asyncCall = async () => {
      const res = await axios.get(
        "https://grammatical-backend.herokuapp.com/api/notfound/pagination/5/1"
      );
      if (res.data.success) {
        console.log(res.data.data);
        setItemslist([...res.data.data]);
        setNextpage((p) => p + 1);
        setTotalpages(res.data.pages);
      }
    };

    try {
      asyncCall();
    } catch (error) {
      console.log(error);
    }
  }, []);

  const [dense, setDense] = React.useState(false);
  const [secondary, setSecondary] = React.useState(false);
  const [itemslist, setItemslist] = React.useState([]);
  const [nextpage, setNextpage] = React.useState(1);
  const [totalpages, setTotalpages] = React.useState(0);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        `https://grammatical-backend.herokuapp.com/api/notfound/${id}`
      );
      if (res.data.success) {
        console.log("success");
        console.log(res.data.data);
        setItemslist(itemslist.filter((item) => item._id !== id));
        itemDeleted();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const nextPage = async (pagenbr) => {
    try {
      const res = await axios.get(
        `https://grammatical-backend.herokuapp.com/api/notfound/pagination/5/${pagenbr}`
      );
      if (res.data.success) {
        console.log(res.data.data);
        setItemslist((curr) => [...curr, ...res.data.data]);
        setNextpage((p) => p + 1);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const goToPage = (category, language, word) => {
    passParameter(language, word);
    if (category === "conjugaison") {
      handleConjugaisonToggle();
    } else if (category === "grammaire") {
      handleGrammaireToggle();
    } else if (category === "orthographe") {
      handleOrthographeToggle();
    } else if (category === "vocabulaire") {
      handleVocabulaireToggle();
    }
  };

  return (
    <Box sx={{ flexGrow: 1, maxWidth: 752 }}>
      <FormGroup row>
        <FormControlLabel
          control={
            <Checkbox
              checked={dense}
              onChange={(event) => setDense(event.target.checked)}
            />
          }
          label="Enable dense"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={secondary}
              onChange={(event) => setSecondary(event.target.checked)}
            />
          }
          label="Show category and language"
        />
      </FormGroup>
      <Grid container spacing={2}></Grid>
      <Grid item xs={12} md={6}>
        <Typography sx={{ mt: 4, mb: 2 }} variant="h6" component="div">
          List:
        </Typography>
        <Demo>
          <List dense={dense}>
            {itemslist.map((item, i) => (
              <ListItem
                key={item._id}
                secondaryAction={
                  <IconButton
                    edge="end"
                    aria-label="delete"
                    onClick={() => handleDelete(item._id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={item.context}
                  className={styles.itemlink}
                  onClick={() =>
                    goToPage(item.type, item.language, item.context)
                  }
                  secondary={
                    secondary ? `${item.type} (${item.language})` : null
                  }
                />
              </ListItem>
            ))}
            {nextpage <= totalpages && (
              <Button variant={"outlined"} onClick={() => nextPage(nextpage)}>
                see more
              </Button>
            )}
          </List>
        </Demo>
      </Grid>
    </Box>
  );
}
