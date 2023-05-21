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
import EditIcon from "@mui/icons-material/Edit";
import axios from "axios";
import { useEffect } from "react";
import styles from "../styles/Categories.module.css";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Input from "@mui/material/Input";
// import { Editor } from "react-draft-wysiwyg";
// import { EditorState, convertFromRaw, convertToRaw } from "draft-js";
// import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import ReactQuill from "react-quill";

const Demo = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
}));

export default function InteractiveList({
  notfoundlang,
  notfoundcontext,
  deleteParameters,
  itemAdded,
  itemDeleted,
  itemEdited,
}) {
  const elementsPerPage = 5;
  useEffect(() => {
    const asyncCall = async () => {
      const res = await axios.get(
        `https://grammatical-backend.herokuapp.com/api/vocabulaire/nosearch/${
          notfoundlang || "en"
        }/${elementsPerPage}/1`
      );
      if (res.data.success) {
        console.log(res.data.data);
        setItemslist([...res.data.data]);
        setNextpage(2);
        setTotalpages(res.data.pages);
      }
      console.log(notfoundlang);
      console.log(notfoundcontext);
      setLang(notfoundlang || "en");
      setcontext2(notfoundcontext || "");
      deleteParameters();
    };

    try {
      asyncCall();
    } catch (error) {
      console.log(error);
    }
  }, []);

  // const [editorState, setEditorState] = React.useState(() =>
  //   EditorState.createEmpty()
  // );

  // const updateTextDescription = async (state) => {
  //   await setEditorState(state);

  //   const data = convertToRaw(editorState.getCurrentContent());
  //   console.log(data);
  //   console.log(data.blocks[0].text);
  // };

  const [dense, setDense] = React.useState(false);
  const [secondary, setSecondary] = React.useState(false);
  const [itemslist, setItemslist] = React.useState([]);

  const [lang, setLang] = React.useState("en");
  const [answer, setanswer] = React.useState("");
  const [context, setcontext] = React.useState("");
  const [examples, setexamples] = React.useState("");
  const [search, setSearch] = React.useState("");
  const [searchword, setSearchword] = React.useState("");

  const [context2, setcontext2] = React.useState("");
  const [answer2, setanswer2] = React.useState("");
  const [examples2, setexamples2] = React.useState("");

  const [nextpage, setNextpage] = React.useState(1);
  const [totalpages, setTotalpages] = React.useState(0);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        `https://grammatical-backend.herokuapp.com/api/vocabulaire/${lang}/${id}`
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

  const handleEdit = async (id) => {
    console.log(id);
    setSecondary((old) => {
      if (old === id) {
        return null;
      } else {
        return id;
      }
    });
    const myitem = itemslist.find((item) => item._id === id);
    console.log(myitem);
    setcontext(String(myitem.context));
    setanswer(String(myitem.answer));
    setexamples(String(myitem.examples));
  };

  const changeLanguage = async (lg) => {
    try {
      const res = await axios.get(
        `https://grammatical-backend.herokuapp.com/api/vocabulaire/nosearch/${lg}/${elementsPerPage}/1`
      );
      if (res.data.success) {
        console.log(res.data.data);
        setItemslist([...res.data.data]);
        setNextpage(2);
        setTotalpages(res.data.pages);
        setLang(lg);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const editInput = async (id) => {
    try {
      const toedit = {
        ...(context ? { context } : {}),
        ...(answer ? { answer } : {}),
        ...(examples ? { examples } : {}),
      };
      console.log(toedit);
      const res = await axios.put(
        `https://grammatical-backend.herokuapp.com/api/vocabulaire/${lang}/${id}`,
        { ...toedit }
      );
      console.log(res);
      if (res.data.success) {
        console.log(res.data.data);
        const myitem = itemslist.find((item) => item._id === id);
        const filteredlist = itemslist.filter((item) => item._id !== id);
        myitem.answer = res.data.data.answer;
        myitem.examples = String(res.data.data.examples);
        myitem.context = res.data.data.context;
        console.log("myitem", myitem);
        setItemslist([{ ...myitem }, ...filteredlist]);
        setSecondary(false);
        itemEdited();
        // try {
        //   const res = await axios.get(
        //     `https://grammatical-backend.herokuapp.com/api/vocabulaire/${lang}`
        //   );
        //   if (res.data.success) {
        //     console.log(res.data.data);
        //     setItemslist([...res.data.data]);
        //   }
        // } catch (error) {
        //   console.log(error);
        // }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const submitNew = async () => {
    try {
      const toadd = {
        context: context2,
        answer: answer2,
        ...(examples2 ? { examples: examples2 } : {}),
      };
      console.log(toadd);
      const res = await axios.post(
        `https://grammatical-backend.herokuapp.com/api/vocabulaire/${lang}`,
        { ...toadd }
      );
      if (res.data.success) {
        console.log("1315465465432", res.data.data);
        setItemslist((old) => [{ ...res.data.data }, ...old]);
        setcontext2("");
        setanswer2("");
        setexamples2("");
        itemAdded();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const nextPage = async (pagenbr) => {
    console.log(pagenbr);
    try {
      const res =
        searchword !== ""
          ? await axios.post(
              `https://grammatical-backend.herokuapp.com/api/vocabulaire/search/${
                lang || "en"
              }/${elementsPerPage}/${pagenbr}`,
              { context: searchword }
            )
          : await axios.get(
              `https://grammatical-backend.herokuapp.com/api/vocabulaire/nosearch/${lang}/${elementsPerPage}/${pagenbr}`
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

  const searchWord = async () => {
    try {
      console.log(search);
      const res = await axios.post(
        `https://grammatical-backend.herokuapp.com/api/vocabulaire/search/${
          lang || "en"
        }/${elementsPerPage}/1`,
        { context: search }
      );
      if (res.data.success) {
        console.log(res.data.data);
        setItemslist([...res.data.data]);
        setNextpage(2);
        setTotalpages(res.data.pages);
        setSearchword(search);
      }
    } catch (error) {
      console.log(error);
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
      </FormGroup>
      <Grid container spacing={2}></Grid>
      <Grid item xs={12} md={6}>
        <Typography sx={{ mt: 4, mb: 2 }} variant="h6" component="div">
          List:
        </Typography>
        <Demo>
          <Button
            variant={`${lang === "en" ? "contained" : "outlined"}`}
            onClick={() => changeLanguage("en")}
          >
            English
          </Button>
          <Button
            variant={`${lang === "fr" ? "contained" : "outlined"}`}
            onClick={() => changeLanguage("fr")}
          >
            Français
          </Button>
          <Button
            variant={`${lang === "de" ? "contained" : "outlined"}`}
            onClick={() => changeLanguage("de")}
          >
            deutch
          </Button>
          <Button
            variant={`${lang === "es" ? "contained" : "outlined"}`}
            onClick={() => changeLanguage("es")}
          >
            spanish
          </Button>
          <Button
            variant={`${lang === "ar" ? "contained" : "outlined"}`}
            onClick={() => changeLanguage("ar")}
          >
            arabic
          </Button>
          <hr style={{ marginTop: "30px" }} />
          <List>
            {/* <ListItem>
              <Editor
                editorState={editorState}
                toolbarClassName="toolbarClassName"
                wrapperClassName="wrapperClassName"
                editorClassName="editorClassName"
                onEditorStateChange={updateTextDescription}
              />
            </ListItem> */}
            <ListItem>
              <FormControl>
                <InputLabel htmlFor="context2">context</InputLabel>
                <Input
                  id="context2"
                  value={context2}
                  onChange={(e) => setcontext2(e.target.value)}
                />
              </FormControl>
            </ListItem>
            <ListItem>
              <FormControl>
                <div>answer: </div>
                {/* <Input
                  id="answer2"
                  value={answer2}
                  onChange={(e) => setanswer2(e.target.value)}
                /> */}
                <ReactQuill
                  theme="snow"
                  value={answer2}
                  onChange={setanswer2}
                />
              </FormControl>
            </ListItem>
            <ListItem>
              <FormControl>
                <div>examples: </div>
                {/* <Input
                  id="examples2"
                  value={examples2}
                  onChange={(e) => setexamples2(e.target.value)}
                /> */}
                <ReactQuill
                  theme="snow"
                  value={examples2}
                  onChange={setexamples2}
                />
              </FormControl>
            </ListItem>
            <div className={styles.submitform}>
              <Button variant="contained" onClick={() => submitNew()}>
                add new
              </Button>
            </div>
          </List>
          <hr style={{ marginBottom: "30px" }} />
          <List dense={dense}>
            <div style={{ marginBottom: "50px" }}>
              <InputLabel htmlFor="searchword">search</InputLabel>
              <Input
                id="searchword"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button
                variant={"contained"}
                style={{ marginLeft: "30px" }}
                onClick={() => searchWord()}
              >
                search
              </Button>
            </div>
            {itemslist.map((item, i) => (
              <div key={item._id}>
                <ListItem
                  secondaryAction={
                    <div>
                      <IconButton
                        edge="end"
                        aria-label="delete"
                        onClick={() => handleEdit(item._id)}
                        className={styles.buttonmargin}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        edge="end"
                        aria-label="delete"
                        onClick={() => handleDelete(item._id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </div>
                  }
                >
                  <ListItemText primary={`${item.context}`} />
                </ListItem>
                {secondary === item._id && (
                  <>
                    {/* <ListItem>
                      <ListItemText
                        primary={`context: ${item.context}`}
                        secondary={`answer: ${item.answer}`}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        secondary={`examples: ${item.examples || ""}`}
                      />
                    </ListItem> */}
                    <ListItem>
                      <FormControl>
                        <InputLabel htmlFor="context">context</InputLabel>
                        <Input
                          id="context"
                          placeholder={item.context}
                          value={context}
                          onChange={(e) => setcontext(e.target.value)}
                        />
                      </FormControl>
                    </ListItem>
                    <ListItem>
                      <FormControl>
                        {/* <InputLabel htmlFor="answer">answer</InputLabel>
                        <Input
                          id="answer"
                          placeholder={item.answer}
                          value={answer}
                          onChange={(e) => setanswer(e.target.value)}
                        /> */}
                        <div>answer: </div>
                        <ReactQuill
                          theme="snow"
                          value={answer}
                          onChange={setanswer}
                        />
                      </FormControl>
                    </ListItem>
                    <ListItem>
                      <FormControl>
                        {/* <InputLabel htmlFor="examples">examples</InputLabel>
                        <Input
                          id="examples"
                          placeholder={item.examples}
                          value={examples}
                          onChange={(e) => setexamples(e.target.value)}
                        /> */}
                        <div>examples: </div>
                        <ReactQuill
                          theme="snow"
                          value={examples}
                          onChange={setexamples}
                        />
                      </FormControl>
                    </ListItem>
                    <div className={styles.submitform}>
                      <Button
                        variant="contained"
                        onClick={() => editInput(item._id)}
                      >
                        edit
                      </Button>
                    </div>
                  </>
                )}
              </div>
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
