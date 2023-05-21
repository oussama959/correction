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
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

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
        `https://grammatical-backend.herokuapp.com/api/conjugaison/nosearch/${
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
      setcontext(notfoundcontext || "");
      deleteParameters();
    };

    try {
      asyncCall();
    } catch (error) {
      console.log(error);
    }
  }, []);

  const [lang, setLang] = React.useState("en");

  const [nextpage, setNextpage] = React.useState(1);
  const [totalpages, setTotalpages] = React.useState(1);

  const [search, setSearch] = React.useState("");
  const [searchword, setSearchword] = React.useState("");

  const [dense, setDense] = React.useState(false);
  const [secondary, setSecondary] = React.useState(null);
  const [itemslist, setItemslist] = React.useState([]);

  const [ii, setii] = React.useState("");
  const [yous, setyous] = React.useState("");
  const [he, sethe] = React.useState("");
  const [she, setshe] = React.useState("");
  const [it, setit] = React.useState("");
  const [youp, setyoup] = React.useState("");
  const [we, setwe] = React.useState("");
  const [they, setthey] = React.useState("");

  const [je, setje] = React.useState("");
  const [tu, settu] = React.useState("");
  const [il, setil] = React.useState("");
  const [elle, setelle] = React.useState("");
  const [nous, setnous] = React.useState("");
  const [vous, setvous] = React.useState("");
  const [ils, setils] = React.useState("");
  const [elles, setelles] = React.useState("");

  const [ana, setana] = React.useState("");
  const [nahnou, setnahnou] = React.useState("");
  const [anta, setanta] = React.useState("");
  const [anti, setanti] = React.useState("");
  const [antoma, setantoma] = React.useState("");
  const [antom, setantom] = React.useState("");
  const [antonna, setantonna] = React.useState("");
  const [howa, sethowa] = React.useState("");
  const [hia, sethia] = React.useState("");
  const [houma_m, sethouma_m] = React.useState("");
  const [houma_f, sethouma_f] = React.useState("");
  const [hom, sethom] = React.useState("");
  const [honna, sethonna] = React.useState("");

  const [yo, setyo] = React.useState("");
  const [tuu, settuu] = React.useState("");
  const [el, setel] = React.useState("");
  const [ella, setella] = React.useState("");
  const [esa, setesa] = React.useState("");
  const [nosotros, setnosotros] = React.useState("");
  const [nosotras, setnosotras] = React.useState("");
  const [vosotros, setvosotros] = React.useState("");
  const [vosotras, setvosotras] = React.useState("");
  const [ellos, setellos] = React.useState("");
  const [ellas, setellas] = React.useState("");

  const [ich, setich] = React.useState("");
  const [du, setdu] = React.useState("");
  const [er, seter] = React.useState("");
  const [sie_1, setsie_1] = React.useState("");
  const [es, setes] = React.useState("");
  const [wir, setwir] = React.useState("");
  const [ihr, setihr] = React.useState("");
  const [sie_2, setsie_2] = React.useState("");
  const [sie_3, setsie_3] = React.useState("");

  const [ii2, setii2] = React.useState("");
  const [yous2, setyous2] = React.useState("");
  const [he2, sethe2] = React.useState("");
  const [she2, setshe2] = React.useState("");
  const [it2, setit2] = React.useState("");
  const [youp2, setyoup2] = React.useState("");
  const [we2, setwe2] = React.useState("");
  const [they2, setthey2] = React.useState("");

  const [je2, setje2] = React.useState("");
  const [tu2, settu2] = React.useState("");
  const [il2, setil2] = React.useState("");
  const [elle2, setelle2] = React.useState("");
  const [nous2, setnous2] = React.useState("");
  const [vous2, setvous2] = React.useState("");
  const [ils2, setils2] = React.useState("");
  const [elles2, setelles2] = React.useState("");

  const [ana2, setana2] = React.useState("");
  const [nahnou2, setnahnou2] = React.useState("");
  const [anta2, setanta2] = React.useState("");
  const [anti2, setanti2] = React.useState("");
  const [antoma2, setantoma2] = React.useState("");
  const [antom2, setantom2] = React.useState("");
  const [antonna2, setantonna2] = React.useState("");
  const [howa2, sethowa2] = React.useState("");
  const [hia2, sethia2] = React.useState("");
  const [houma_m2, sethouma_m2] = React.useState("");
  const [houma_f2, sethouma_f2] = React.useState("");
  const [hom2, sethom2] = React.useState("");
  const [honna2, sethonna2] = React.useState("");

  const [yo2, setyo2] = React.useState("");
  const [tuu2, settuu2] = React.useState("");
  const [el2, setel2] = React.useState("");
  const [ella2, setella2] = React.useState("");
  const [esa2, setesa2] = React.useState("");
  const [nosotros2, setnosotros2] = React.useState("");
  const [nosotras2, setnosotras2] = React.useState("");
  const [vosotros2, setvosotros2] = React.useState("");
  const [vosotras2, setvosotras2] = React.useState("");
  const [ellos2, setellos2] = React.useState("");
  const [ellas2, setellas2] = React.useState("");

  const [ich2, setich2] = React.useState("");
  const [du2, setdu2] = React.useState("");
  const [er2, seter2] = React.useState("");
  const [sie_12, setsie_12] = React.useState("");
  const [es2, setes2] = React.useState("");
  const [wir2, setwir2] = React.useState("");
  const [ihr2, setihr2] = React.useState("");
  const [sie_22, setsie_22] = React.useState("");
  const [sie_32, setsie_32] = React.useState("");

  const [context, setcontext] = React.useState("");
  const [temps, settemps] = React.useState("");

  const setAllBlank = () => {
    setii("");
    setyous("");
    sethe("");
    setshe("");
    setit("");
    setyoup("");
    setwe("");
    setthey("");
    setje("");
    settu("");
    setil("");
    setelle("");
    setnous("");
    setvous("");
    setils("");
    setelles("");
    setana("");
    setnahnou("");
    setanta("");
    setanti("");
    setantoma("");
    setantom("");
    setantonna("");
    sethowa("");
    sethia("");
    sethouma_m("");
    sethouma_f("");
    sethom("");
    sethonna("");
    setich("");
    setdu("");
    seter("");
    setsie_1("");
    setes("");
    setwir("");
    setihr("");
    setsie_2("");
    setsie_3("");
    setyo("");
    settuu("");
    setel("");
    setella("");
    setesa("");
    setnosotros("");
    setnosotras("");
    setvosotros("");
    setvosotras("");
    setellos("");
    setellas("");
  };

  const setAllBlank2 = () => {
    setii2("");
    setyous2("");
    sethe2("");
    setshe2("");
    setit2("");
    setyoup2("");
    setwe2("");
    setthey2("");
    setje2("");
    settu2("");
    setil2("");
    setelle2("");
    setnous2("");
    setvous2("");
    setils2("");
    setelles2("");
    setana2("");
    setnahnou2("");
    setanta2("");
    setanti2("");
    setantoma2("");
    setantom2("");
    setantonna2("");
    sethowa2("");
    sethia2("");
    sethouma_m2("");
    sethouma_f2("");
    sethom2("");
    sethonna2("");
    setich2("");
    setdu2("");
    seter2("");
    setsie_12("");
    setes2("");
    setwir2("");
    setihr2("");
    setsie_22("");
    setsie_32("");
    setyo2("");
    settuu2("");
    setel2("");
    setella2("");
    setesa2("");
    setnosotros2("");
    setnosotras2("");
    setvosotros2("");
    setvosotras2("");
    setellos2("");
    setellas2("");
    setcontext("");
    settemps("");
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        `https://grammatical-backend.herokuapp.com/api/conjugaison/${lang}/${id}`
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
    setAllBlank();
  };

  const changeLanguage = async (lg) => {
    try {
      const res = await axios.get(
        `https://grammatical-backend.herokuapp.com/api/conjugaison/${lg}`
      );
      if (res.data.success) {
        console.log(res.data.data);
        setItemslist([...res.data.data]);
        setLang(lg);
        setcontext("");
        settemps("");
        setSecondary(null);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const editInputEn = async (id) => {
    try {
      const toedit = {
        ...(ii ? { i: ii } : {}),
        ...(yous ? { you_s: yous } : {}),
        ...(he ? { he } : {}),
        ...(she ? { she } : {}),
        ...(it ? { it } : {}),
        ...(we ? { we } : {}),
        ...(youp ? { you_p: youp } : {}),
        ...(they ? { they } : {}),
      };
      console.log(toedit);
      const res = await axios.put(
        `https://grammatical-backend.herokuapp.com/api/conjugaison/en/${id}`,
        { ...toedit }
      );
      console.log(res);
      if (res.data.success) {
        console.log(res.data.data);
        // try {
        //   const res = await axios.get(
        //     `https://grammatical-backend.herokuapp.com/api/conjugaison/en`
        //   );
        //   if (res.data.success) {
        //     console.log(res.data.data);
        //     setItemslist([...res.data.data]);
        //     setAllBlank();
        //   }
        // } catch (error) {
        //   console.log(error);
        // }
        const filteredlist = itemslist.filter((item) => item._id !== id);
        setItemslist([{ ...res.data.data }, ...filteredlist]);
        setAllBlank();
        setSecondary(null);
        itemEdited();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const editInputFr = async (id) => {
    try {
      const toedit = {
        ...(je ? { je } : {}),
        ...(tu ? { tu } : {}),
        ...(il ? { il } : {}),
        ...(elle ? { elle } : {}),
        ...(nous ? { nous } : {}),
        ...(vous ? { vous } : {}),
        ...(ils ? { ils } : {}),
        ...(elles ? { elles } : {}),
      };
      console.log(toedit);
      const res = await axios.put(
        `https://grammatical-backend.herokuapp.com/api/conjugaison/fr/${id}`,
        { ...toedit }
      );
      console.log(res);
      if (res.data.success) {
        console.log(res.data.data);
        // try {
        //   const res = await axios.get(
        //     `https://grammatical-backend.herokuapp.com/api/conjugaison/fr`
        //   );
        //   if (res.data.success) {
        //     console.log(res.data.data);
        //     setItemslist([...res.data.data]);
        //     setAllBlank();
        //   }
        // } catch (error) {
        //   console.log(error);
        // }
        const filteredlist = itemslist.filter((item) => item._id !== id);
        setItemslist([{ ...res.data.data }, ...filteredlist]);
        setAllBlank();
        setSecondary(null);
        itemEdited();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const editInputAr = async (id) => {
    try {
      const toedit = {
        ...(ana ? { ana } : {}),
        ...(anti ? { anti } : {}),
        ...(anta ? { anta } : {}),
        ...(antoma ? { antoma } : {}),
        ...(antom ? { antom } : {}),
        ...(antonna ? { antonna } : {}),
        ...(howa ? { howa } : {}),
        ...(hia ? { hia } : {}),
        ...(houma_m ? { houma_m } : {}),
        ...(houma_f ? { houma_f } : {}),
        ...(hom ? { hom } : {}),
        ...(honna ? { honna } : {}),
      };
      console.log(toedit);
      const res = await axios.put(
        `https://grammatical-backend.herokuapp.com/api/conjugaison/ar/${id}`,
        { ...toedit }
      );
      console.log(res);
      if (res.data.success) {
        console.log(res.data.data);
        // try {
        //   const res = await axios.get(
        //     `https://grammatical-backend.herokuapp.com/api/conjugaison/ar`
        //   );
        //   if (res.data.success) {
        //     console.log(res.data.data);
        //     setItemslist([...res.data.data]);
        //     setAllBlank();
        //   }
        // } catch (error) {
        //   console.log(error);
        // }
        const filteredlist = itemslist.filter((item) => item._id !== id);
        setItemslist([{ ...res.data.data }, ...filteredlist]);
        setAllBlank();
        setSecondary(null);
        itemEdited();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const editInputDe = async (id) => {
    try {
      const toedit = {
        ...(ich ? { ich } : {}),
        ...(du ? { du } : {}),
        ...(er ? { er } : {}),
        ...(sie_1 ? { sie_1 } : {}),
        ...(es ? { es } : {}),
        ...(wir ? { wir } : {}),
        ...(ihr ? { ihr } : {}),
        ...(sie_2 ? { sie_2 } : {}),
        ...(sie_3 ? { sie_3 } : {}),
      };
      console.log(toedit);
      const res = await axios.put(
        `https://grammatical-backend.herokuapp.com/api/conjugaison/de/${id}`,
        { ...toedit }
      );
      console.log(res);
      if (res.data.success) {
        console.log(res.data.data);
        // try {
        //   const res = await axios.get(
        //     `https://grammatical-backend.herokuapp.com/api/conjugaison/de`
        //   );
        //   if (res.data.success) {
        //     console.log(res.data.data);
        //     setItemslist([...res.data.data]);
        //     setAllBlank();
        //   }
        // } catch (error) {
        //   console.log(error);
        // }
        const filteredlist = itemslist.filter((item) => item._id !== id);
        setItemslist([{ ...res.data.data }, ...filteredlist]);
        setAllBlank();
        setSecondary(null);
        itemEdited();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const editInputEs = async (id) => {
    try {
      const toedit = {
        ...(yo ? { yo } : {}),
        ...(tuu ? { tu: tuu } : {}),
        ...(el ? { el } : {}),
        ...(ella ? { ella } : {}),
        ...(esa ? { esa } : {}),
        ...(nosotros ? { nosotros } : {}),
        ...(nosotras ? { nosotras } : {}),
        ...(vosotros ? { vosotros } : {}),
        ...(vosotras ? { vosotras } : {}),
        ...(ellos ? { ellos } : {}),
        ...(ellas ? { ellas } : {}),
      };
      console.log(toedit);
      const res = await axios.put(
        `https://grammatical-backend.herokuapp.com/api/conjugaison/es/${id}`,
        { ...toedit }
      );
      console.log(res);
      if (res.data.success) {
        console.log(res.data.data);
        // try {
        //   const res = await axios.get(
        //     `https://grammatical-backend.herokuapp.com/api/conjugaison/es`
        //   );
        //   if (res.data.success) {
        //     console.log(res.data.data);
        //     setItemslist([...res.data.data]);
        //     setAllBlank();
        //   }
        // } catch (error) {
        //   console.log(error);
        // }
        const filteredlist = itemslist.filter((item) => item._id !== id);
        setItemslist([{ ...res.data.data }, ...filteredlist]);
        setAllBlank();
        setSecondary(null);
        itemEdited();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const submitNew = async () => {
    try {
      let toadd;
      if (lang === "en") {
        toadd = {
          context,
          temps,
          ...(ii2 ? { i: ii2 } : {}),
          ...(yous2 ? { you_s: yous2 } : {}),
          ...(he2 ? { he: he2 } : {}),
          ...(she2 ? { she: she2 } : {}),
          ...(it2 ? { it: it2 } : {}),
          ...(we2 ? { we: we2 } : {}),
          ...(youp2 ? { you_p: youp2 } : {}),
          ...(they2 ? { they: they2 } : {}),
        };
      } else if (lang === "fr") {
        toadd = {
          context,
          temps,
          ...(je2 ? { je: je2 } : {}),
          ...(tu2 ? { tu: tu2 } : {}),
          ...(il2 ? { il: il2 } : {}),
          ...(elle2 ? { elle: elle2 } : {}),
          ...(nous2 ? { nous: nous2 } : {}),
          ...(vous2 ? { vous: vous2 } : {}),
          ...(ils2 ? { ils: ils2 } : {}),
          ...(elles2 ? { elles: elles2 } : {}),
        };
      } else if (lang === "ar") {
        toadd = {
          context,
          temps,
          ...(ana2 ? { ana: ana2 } : {}),
          ...(anti2 ? { anti: anti2 } : {}),
          ...(anta2 ? { anta: anta2 } : {}),
          ...(antoma2 ? { antoma: antoma2 } : {}),
          ...(antom2 ? { antom: antom2 } : {}),
          ...(antonna2 ? { antonna: antonna2 } : {}),
          ...(howa2 ? { howa: howa2 } : {}),
          ...(hia2 ? { hia: hia2 } : {}),
          ...(houma_m2 ? { houma_m: houma_m2 } : {}),
          ...(houma_f2 ? { houma_f: houma_f2 } : {}),
          ...(hom2 ? { hom: hom2 } : {}),
          ...(honna2 ? { honna: honna2 } : {}),
        };
      } else if (lang === "de") {
        toadd = {
          context,
          temps,
          ...(ich2 ? { ich: ich2 } : {}),
          ...(du2 ? { du: du2 } : {}),
          ...(er2 ? { er: er2 } : {}),
          ...(sie_12 ? { sie_1: sie_12 } : {}),
          ...(es2 ? { es: es2 } : {}),
          ...(wir2 ? { wir: wir2 } : {}),
          ...(ihr2 ? { ihr: ihr2 } : {}),
          ...(sie_22 ? { sie_2: sie_22 } : {}),
          ...(sie_32 ? { sie_3: sie_32 } : {}),
        };
      } else if (lang === "es") {
        toadd = {
          context,
          temps,
          ...(yo2 ? { yo: yo2 } : {}),
          ...(tuu2 ? { tu: tuu2 } : {}),
          ...(el2 ? { el: el2 } : {}),
          ...(ella2 ? { ella: ella2 } : {}),
          ...(esa2 ? { esa: esa2 } : {}),
          ...(nosotros2 ? { nosotros: nosotros2 } : {}),
          ...(nosotras2 ? { nosotras: nosotras2 } : {}),
          ...(vosotros2 ? { vosotros: vosotros2 } : {}),
          ...(vosotras2 ? { vosotras: vosotras2 } : {}),
          ...(ellos2 ? { ellos: ellos2 } : {}),
          ...(ellas2 ? { ellas: ellas2 } : {}),
        };
      }
      console.log(toadd);
      const res = await axios.post(
        `https://grammatical-backend.herokuapp.com/api/conjugaison/${lang}`,
        { ...toadd }
      );
      if (res.data.success) {
        console.log(res.data.data);
        setItemslist((old) => [{ ...res.data.data }, ...old]);
        setAllBlank2();
        setSecondary(null);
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
              `https://grammatical-backend.herokuapp.com/api/conjugaison/search/${
                lang || "en"
              }/${elementsPerPage}/${pagenbr}`,
              { context: searchword }
            )
          : await axios.get(
              `https://grammatical-backend.herokuapp.com/api/conjugaison/nosearch/${lang}/${elementsPerPage}/${pagenbr}`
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
        `https://grammatical-backend.herokuapp.com/api/conjugaison/search/${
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
          <hr style={{ marginTop: "30px", marginBottom: "10px" }} />
          {lang === "en" && (
            <>
              <div className={styles.formgrid}>
                <FormControl>
                  <InputLabel htmlFor="context1">Context</InputLabel>
                  <Input
                    id="context1"
                    value={context}
                    onChange={(e) => setcontext(e.target.value)}
                  />
                </FormControl>
                {/* <FormControl>
                  <InputLabel htmlFor="temps1">Temps</InputLabel>
                  <Input
                    id="temps1"
                    value={temps}
                    onChange={(e) => settemps(e.target.value)}
                  />
                </FormControl> */}
                <FormControl>
                  <InputLabel id="tempslabel1" htmlFor="temps1">
                    Temps
                  </InputLabel>
                  <Select
                    labelId="tempslabel1"
                    id="temps1"
                    value={temps}
                    label="Temps"
                    onChange={(e) => settemps(e.target.value)}
                  >
                    <MenuItem value={"past"}>past</MenuItem>
                    <MenuItem value={"present"}>present</MenuItem>
                    <MenuItem value={"future"}>future</MenuItem>
                    <MenuItem value={"past perfect"}>past perfect</MenuItem>
                    <MenuItem value={"present perfect"}>
                      present perfect
                    </MenuItem>
                    <MenuItem value={"future perfect"}>future perfect</MenuItem>
                  </Select>
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2i">I</InputLabel>
                  <Input
                    id="2i"
                    value={ii2}
                    onChange={(e) => setii2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2you_s">You_s</InputLabel>
                  <Input
                    id="2you_s"
                    value={yous2}
                    onChange={(e) => setyous2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2he">He</InputLabel>
                  <Input
                    id="2he"
                    value={he2}
                    onChange={(e) => sethe2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2she">She</InputLabel>
                  <Input
                    id="2she"
                    value={she2}
                    onChange={(e) => setshe2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2it">It</InputLabel>
                  <Input
                    id="2it"
                    value={it2}
                    onChange={(e) => setit2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2we">We</InputLabel>
                  <Input
                    id="2we"
                    value={we2}
                    onChange={(e) => setwe2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2youp">You_p</InputLabel>
                  <Input
                    id="2youp"
                    value={youp2}
                    onChange={(e) => setyoup2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2they">They</InputLabel>
                  <Input
                    id="2they"
                    value={they2}
                    onChange={(e) => setthey2(e.target.value)}
                  />
                </FormControl>
              </div>
              <div className={styles.submitform}>
                <Button variant="contained" onClick={() => submitNew()}>
                  add new
                </Button>
              </div>
            </>
          )}
          {lang === "fr" && (
            <>
              <div className={styles.formgrid}>
                <FormControl>
                  <InputLabel htmlFor="context2">Context</InputLabel>
                  <Input
                    id="context2"
                    value={context}
                    onChange={(e) => setcontext(e.target.value)}
                  />
                </FormControl>
                {/* <FormControl>
                  <InputLabel htmlFor="temps2">Temps</InputLabel>
                  <Input
                    id="temps2"
                    value={temps}
                    onChange={(e) => settemps(e.target.value)}
                  />
                </FormControl> */}
                <FormControl>
                  <InputLabel id="tempslabel2" htmlFor="temps2">
                    Temps
                  </InputLabel>
                  <Select
                    labelId="tempslabel2"
                    id="temps2"
                    value={temps}
                    label="Temps"
                    onChange={(e) => settemps(e.target.value)}
                  >
                    <MenuItem value={"présent"}>présent</MenuItem>
                    <MenuItem value={"futur simple"}>futur simple</MenuItem>
                    <MenuItem value={"passé composé"}>passé composé</MenuItem>
                    <MenuItem value={"imparfait"}>imparfait</MenuItem>
                    <MenuItem value={"passé simple"}>passé simple</MenuItem>
                    <MenuItem value={"plus-que-parfait"}>
                      plus-que-parfait
                    </MenuItem>
                    <MenuItem value={"passé antérieur"}>
                      passé antérieur
                    </MenuItem>
                    <MenuItem value={"futur antérieur"}>
                      futur antérieur
                    </MenuItem>
                  </Select>
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2je">Je</InputLabel>
                  <Input
                    id="2je"
                    value={je2}
                    onChange={(e) => setje2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2tu">Tu</InputLabel>
                  <Input
                    id="2tu"
                    value={tu2}
                    onChange={(e) => settu2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2il">Il</InputLabel>
                  <Input
                    id="2il"
                    value={il2}
                    onChange={(e) => setil2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2elle">Elle</InputLabel>
                  <Input
                    id="2elle"
                    value={elle2}
                    onChange={(e) => setelle2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2nous">Nous</InputLabel>
                  <Input
                    id="2nous"
                    value={nous2}
                    onChange={(e) => setnous2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2vous">Vous</InputLabel>
                  <Input
                    id="2vous"
                    value={vous2}
                    onChange={(e) => setvous2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2ils">Ils</InputLabel>
                  <Input
                    id="2ils"
                    value={ils2}
                    onChange={(e) => setils2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2elles">Elles</InputLabel>
                  <Input
                    id="2elles"
                    value={elles2}
                    onChange={(e) => setelles2(e.target.value)}
                  />
                </FormControl>
              </div>
              <div className={styles.submitform}>
                <Button variant="contained" onClick={() => submitNew()}>
                  add new
                </Button>
              </div>
            </>
          )}
          {lang === "ar" && (
            <>
              <div className={styles.formgrid}>
                <FormControl>
                  <InputLabel htmlFor="context3">Context</InputLabel>
                  <Input
                    id="context3"
                    value={context}
                    onChange={(e) => setcontext(e.target.value)}
                  />
                </FormControl>
                {/* <FormControl>
                  <InputLabel htmlFor="temps3">Temps</InputLabel>
                  <Input
                    id="temps3"
                    value={temps}
                    onChange={(e) => settemps(e.target.value)}
                  />
                </FormControl> */}
                <FormControl>
                  <InputLabel id="tempslabel3" htmlFor="temps3">
                    Temps
                  </InputLabel>
                  <Select
                    labelId="tempslabel3"
                    id="temps3"
                    value={temps}
                    label="Temps"
                    onChange={(e) => settemps(e.target.value)}
                  >
                    <MenuItem value={"madhi"}>madhi</MenuItem>
                    <MenuItem value={"modhara3"}>modhara3</MenuItem>
                    <MenuItem value={"amr"}>amr</MenuItem>
                  </Select>
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2ana">ana</InputLabel>
                  <Input
                    id="2ana"
                    value={ana2}
                    onChange={(e) => setana2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2nahnou">nahnou</InputLabel>
                  <Input
                    id="2nahnou"
                    value={nahnou2}
                    onChange={(e) => setnahnou2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2anta">anta</InputLabel>
                  <Input
                    id="2anta"
                    value={anta2}
                    onChange={(e) => setanta2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2anti">anti</InputLabel>
                  <Input
                    id="2anti"
                    value={anti2}
                    onChange={(e) => setanti2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2antoma">antoma</InputLabel>
                  <Input
                    id="2antoma"
                    value={antoma2}
                    onChange={(e) => setantoma2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2antom">antom</InputLabel>
                  <Input
                    id="2antom"
                    value={antom2}
                    onChange={(e) => setantom2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2antonna">antonna</InputLabel>
                  <Input
                    id="2antonna"
                    value={antonna2}
                    onChange={(e) => setantonna2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2howa">howa</InputLabel>
                  <Input
                    id="2howa"
                    value={howa2}
                    onChange={(e) => sethowa2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2hia">hia</InputLabel>
                  <Input
                    id="2hia"
                    value={hia2}
                    onChange={(e) => sethia2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2houma_m">houma_m</InputLabel>
                  <Input
                    id="2houma_m"
                    value={houma_m2}
                    onChange={(e) => sethouma_m2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2houma_f">houma_f</InputLabel>
                  <Input
                    id="2houma_f"
                    value={houma_f2}
                    onChange={(e) => sethouma_f2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2hom">hom</InputLabel>
                  <Input
                    id="2hom"
                    value={hom2}
                    onChange={(e) => sethom2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2honna">honna</InputLabel>
                  <Input
                    id="2honna"
                    value={honna2}
                    onChange={(e) => sethonna2(e.target.value)}
                  />
                </FormControl>
              </div>
              <div className={styles.submitform}>
                <Button variant="contained" onClick={() => submitNew()}>
                  add new
                </Button>
              </div>
            </>
          )}
          {lang === "de" && (
            <>
              <div className={styles.formgrid}>
                <FormControl>
                  <InputLabel htmlFor="context4">Context</InputLabel>
                  <Input
                    id="context4"
                    value={context}
                    onChange={(e) => setcontext(e.target.value)}
                  />
                </FormControl>
                {/* <FormControl>
                    <InputLabel htmlFor="temps4">Temps</InputLabel>
                    <Input
                      id="temps4"
                      value={temps}
                      onChange={(e) => settemps(e.target.value)}
                    />
                  </FormControl> */}
                <FormControl>
                  <InputLabel id="tempslabel4" htmlFor="temps4">
                    Temps
                  </InputLabel>
                  <Select
                    labelId="tempslabel4"
                    id="temps4"
                    value={temps}
                    label="Temps"
                    onChange={(e) => settemps(e.target.value)}
                  >
                    <MenuItem value={"Präsens"}>Präsens</MenuItem>
                    <MenuItem value={"Perfekt"}>Perfekt</MenuItem>
                    <MenuItem value={"Präteritum"}>Präteritum</MenuItem>
                    <MenuItem value={"Plusquamperfekt"}>
                      Plusquamperfekt
                    </MenuItem>
                    <MenuItem value={"Futur1"}>Futur1</MenuItem>
                    <MenuItem value={"Futur2"}>Futur2</MenuItem>
                  </Select>
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2ich">ich</InputLabel>
                  <Input
                    id="2ich"
                    value={ich2}
                    onChange={(e) => setich2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2du">du</InputLabel>
                  <Input
                    id="2du"
                    value={du2}
                    onChange={(e) => setdu2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2er">er</InputLabel>
                  <Input
                    id="2er"
                    value={er2}
                    onChange={(e) => seter2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2sie_1">sie_1</InputLabel>
                  <Input
                    id="2sie_1"
                    value={sie_12}
                    onChange={(e) => setsie_12(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2es">es</InputLabel>
                  <Input
                    id="2es"
                    value={es2}
                    onChange={(e) => setes2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2wir">wir</InputLabel>
                  <Input
                    id="2wir"
                    value={wir2}
                    onChange={(e) => setwir2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2ihr">ihr</InputLabel>
                  <Input
                    id="2ihr"
                    value={ihr2}
                    onChange={(e) => setihr2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2sie_2">sie_2</InputLabel>
                  <Input
                    id="2sie_2"
                    value={sie_22}
                    onChange={(e) => setsie_22(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2sie_3">sie_3</InputLabel>
                  <Input
                    id="2sie_3"
                    value={sie_32}
                    onChange={(e) => setsie_32(e.target.value)}
                  />
                </FormControl>
              </div>
              <div className={styles.submitform}>
                <Button variant="contained" onClick={() => submitNew()}>
                  add new
                </Button>
              </div>
            </>
          )}
          {lang === "es" && (
            <>
              <div className={styles.formgrid}>
                <FormControl>
                  <InputLabel htmlFor="context5">Context</InputLabel>
                  <Input
                    id="context5"
                    value={context}
                    onChange={(e) => setcontext(e.target.value)}
                  />
                </FormControl>
                {/* <FormControl>
                  <InputLabel htmlFor="temps6">Temps</InputLabel>
                  <Input
                    id="temps6"
                    value={temps}
                    onChange={(e) => settemps(e.target.value)}
                  />
                </FormControl> */}
                <FormControl>
                  <InputLabel id="tempslabel5" htmlFor="temps5">
                    Temps
                  </InputLabel>
                  <Select
                    labelId="tempslabel5"
                    id="temps5"
                    value={temps}
                    label="Temps"
                    onChange={(e) => settemps(e.target.value)}
                  >
                    <MenuItem value={"presente"}>presente</MenuItem>
                    <MenuItem value={"pasado"}>pasado</MenuItem>
                    <MenuItem value={"futuro"}>futuro</MenuItem>
                  </Select>
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2yo">yo</InputLabel>
                  <Input
                    id="2yo"
                    value={yo2}
                    onChange={(e) => setyo2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2tuu">tu</InputLabel>
                  <Input
                    id="2tuu"
                    value={tuu2}
                    onChange={(e) => settuu2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2el">el</InputLabel>
                  <Input
                    id="2el"
                    value={el2}
                    onChange={(e) => setel2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2ella">ella</InputLabel>
                  <Input
                    id="2ella"
                    value={ella2}
                    onChange={(e) => setella2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2esa">esa</InputLabel>
                  <Input
                    id="2esa"
                    value={esa2}
                    onChange={(e) => setesa2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2nosotros">nosotros</InputLabel>
                  <Input
                    id="2nosotros"
                    value={nosotros2}
                    onChange={(e) => setnosotros2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2nosotras">nosotras</InputLabel>
                  <Input
                    id="2nosotras"
                    value={nosotras2}
                    onChange={(e) => setnosotras2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2vosotros">vosotros</InputLabel>
                  <Input
                    id="2vosotros"
                    value={vosotros2}
                    onChange={(e) => setvosotros2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2vosotras">vosotras</InputLabel>
                  <Input
                    id="2vosotras"
                    value={vosotras2}
                    onChange={(e) => setvosotras2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2ellos">ellos</InputLabel>
                  <Input
                    id="2ellos"
                    value={ellos2}
                    onChange={(e) => setellos2(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <InputLabel htmlFor="2ellas">ellas</InputLabel>
                  <Input
                    id="2ellas"
                    value={ellas2}
                    onChange={(e) => setellas2(e.target.value)}
                  />
                </FormControl>
              </div>
              <div className={styles.submitform}>
                <Button variant="contained" onClick={() => submitNew()}>
                  add new
                </Button>
              </div>
            </>
          )}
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
                  <ListItemText primary={`${item.context} (${item.temps})`} />
                </ListItem>
                {secondary === item._id && (
                  <ListItem>
                    {[...itemslist.filter((it) => it._id === item._id)].map(
                      (elem) => (
                        <div key={elem._id + "123456"}>
                          {lang === "en" && (
                            <>
                              <div className={styles.formgrid}>
                                <FormControl>
                                  <InputLabel htmlFor="i">I</InputLabel>
                                  <Input
                                    id="i"
                                    placeholder={elem.i}
                                    value={ii}
                                    onChange={(e) => setii(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="you_s">You_s</InputLabel>
                                  <Input
                                    id="you_s"
                                    placeholder={elem.you_s}
                                    value={yous}
                                    onChange={(e) => setyous(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="he">He</InputLabel>
                                  <Input
                                    id="he"
                                    placeholder={elem.he}
                                    value={he}
                                    onChange={(e) => sethe(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="she">She</InputLabel>
                                  <Input
                                    id="she"
                                    placeholder={elem.she}
                                    value={she}
                                    onChange={(e) => setshe(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="it">It</InputLabel>
                                  <Input
                                    id="it"
                                    placeholder={elem.it}
                                    value={it}
                                    onChange={(e) => setit(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="we">We</InputLabel>
                                  <Input
                                    id="we"
                                    placeholder={elem.we}
                                    value={we}
                                    onChange={(e) => setwe(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="youp">You_p</InputLabel>
                                  <Input
                                    id="youp"
                                    placeholder={elem.you_p}
                                    value={youp}
                                    onChange={(e) => setyoup(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="they">They</InputLabel>
                                  <Input
                                    id="they"
                                    placeholder={elem.they}
                                    value={they}
                                    onChange={(e) => setthey(e.target.value)}
                                  />
                                </FormControl>
                              </div>
                              <div className={styles.submitform}>
                                <Button
                                  variant="contained"
                                  onClick={() => editInputEn(elem._id)}
                                >
                                  edit
                                </Button>
                              </div>
                            </>
                          )}
                          {lang === "fr" && (
                            <>
                              <div className={styles.formgrid}>
                                <FormControl>
                                  <InputLabel htmlFor="je">Je</InputLabel>
                                  <Input
                                    id="je"
                                    placeholder={elem.je}
                                    value={je}
                                    onChange={(e) => setje(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="tu">Tu</InputLabel>
                                  <Input
                                    id="tu"
                                    placeholder={elem.tu}
                                    value={tu}
                                    onChange={(e) => settu(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="il">Il</InputLabel>
                                  <Input
                                    id="il"
                                    placeholder={elem.il}
                                    value={il}
                                    onChange={(e) => setil(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="elle">Elle</InputLabel>
                                  <Input
                                    id="elle"
                                    placeholder={elem.elle}
                                    value={elle}
                                    onChange={(e) => setelle(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="nous">Nous</InputLabel>
                                  <Input
                                    id="nous"
                                    placeholder={elem.nous}
                                    value={nous}
                                    onChange={(e) => setnous(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="vous">Vous</InputLabel>
                                  <Input
                                    id="vous"
                                    placeholder={elem.vous}
                                    value={vous}
                                    onChange={(e) => setvous(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="ils">Ils</InputLabel>
                                  <Input
                                    id="ils"
                                    placeholder={elem.ils}
                                    value={ils}
                                    onChange={(e) => setils(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="elles">Elles</InputLabel>
                                  <Input
                                    id="elles"
                                    placeholder={elem.elles}
                                    value={elles}
                                    onChange={(e) => setelles(e.target.value)}
                                  />
                                </FormControl>
                              </div>
                              <div className={styles.submitform}>
                                <Button
                                  variant="contained"
                                  onClick={() => editInputFr(elem._id)}
                                >
                                  edit
                                </Button>
                              </div>
                            </>
                          )}
                          {lang === "ar" && (
                            <>
                              <div className={styles.formgrid}>
                                <FormControl>
                                  <InputLabel htmlFor="ana">ana</InputLabel>
                                  <Input
                                    id="ana"
                                    placeholder={elem.ana}
                                    value={ana}
                                    onChange={(e) => setana(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="nahnou">
                                    nahnou
                                  </InputLabel>
                                  <Input
                                    id="nahnou"
                                    placeholder={elem.nahnou}
                                    value={nahnou}
                                    onChange={(e) => setnahnou(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="anta">anta</InputLabel>
                                  <Input
                                    id="anta"
                                    placeholder={elem.anta}
                                    value={anta}
                                    onChange={(e) => setanta(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="anti">anti</InputLabel>
                                  <Input
                                    id="anti"
                                    placeholder={elem.anti}
                                    value={anti}
                                    onChange={(e) => setanti(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="antoma">
                                    antoma
                                  </InputLabel>
                                  <Input
                                    id="antoma"
                                    placeholder={elem.antoma}
                                    value={antoma}
                                    onChange={(e) => setantoma(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="antom">antom</InputLabel>
                                  <Input
                                    id="antom"
                                    placeholder={elem.antom}
                                    value={antom}
                                    onChange={(e) => setantom(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="antonna">
                                    antonna
                                  </InputLabel>
                                  <Input
                                    id="antonna"
                                    placeholder={elem.antonna}
                                    value={antonna}
                                    onChange={(e) => setantonna(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="howa">howa</InputLabel>
                                  <Input
                                    id="howa"
                                    placeholder={elem.howa}
                                    value={howa}
                                    onChange={(e) => sethowa(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="hia">hia</InputLabel>
                                  <Input
                                    id="hia"
                                    placeholder={elem.hia}
                                    value={hia}
                                    onChange={(e) => sethia(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="houma_m">
                                    houma_m
                                  </InputLabel>
                                  <Input
                                    id="houma_m"
                                    placeholder={elem.houma_m}
                                    value={houma_m}
                                    onChange={(e) => sethouma_m(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="houma_f">
                                    houma_f
                                  </InputLabel>
                                  <Input
                                    id="houma_f"
                                    placeholder={elem.houma_f}
                                    value={houma_f}
                                    onChange={(e) => sethouma_f(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="hom">hom</InputLabel>
                                  <Input
                                    id="hom"
                                    placeholder={elem.hom}
                                    value={hom}
                                    onChange={(e) => sethom(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="honna">honna</InputLabel>
                                  <Input
                                    id="honna"
                                    placeholder={elem.honna}
                                    value={honna}
                                    onChange={(e) => sethonna(e.target.value)}
                                  />
                                </FormControl>
                              </div>
                              <div className={styles.submitform}>
                                <Button
                                  variant="contained"
                                  onClick={() => editInputAr(elem._id)}
                                >
                                  edit
                                </Button>
                              </div>
                            </>
                          )}
                          {lang === "de" && (
                            <>
                              <div className={styles.formgrid}>
                                <FormControl>
                                  <InputLabel htmlFor="ich">ich</InputLabel>
                                  <Input
                                    id="ich"
                                    placeholder={elem.ich}
                                    value={ich}
                                    onChange={(e) => setich(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="du">du</InputLabel>
                                  <Input
                                    id="du"
                                    placeholder={elem.du}
                                    value={du}
                                    onChange={(e) => setdu(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="er">er</InputLabel>
                                  <Input
                                    id="er"
                                    placeholder={elem.er}
                                    value={er}
                                    onChange={(e) => seter(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="sie_1">sie_1</InputLabel>
                                  <Input
                                    id="sie_1"
                                    placeholder={elem.sie_1}
                                    value={sie_1}
                                    onChange={(e) => setsie_1(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="es">es</InputLabel>
                                  <Input
                                    id="es"
                                    placeholder={elem.es}
                                    value={es}
                                    onChange={(e) => setes(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="wir">wir</InputLabel>
                                  <Input
                                    id="wir"
                                    placeholder={elem.wir}
                                    value={wir}
                                    onChange={(e) => setwir(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="ihr">ihr</InputLabel>
                                  <Input
                                    id="ihr"
                                    placeholder={elem.ihr}
                                    value={ihr}
                                    onChange={(e) => setihr(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="sie_2">sie_2</InputLabel>
                                  <Input
                                    id="sie_2"
                                    placeholder={elem.sie_2}
                                    value={sie_2}
                                    onChange={(e) => setsie_2(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="sie_3">sie_3</InputLabel>
                                  <Input
                                    id="sie_3"
                                    placeholder={elem.sie_3}
                                    value={sie_3}
                                    onChange={(e) => setsie_3(e.target.value)}
                                  />
                                </FormControl>
                              </div>
                              <div className={styles.submitform}>
                                <Button
                                  variant="contained"
                                  onClick={() => editInputDe(elem._id)}
                                >
                                  edit
                                </Button>
                              </div>
                            </>
                          )}
                          {lang === "es" && (
                            <>
                              <div className={styles.formgrid}>
                                <FormControl>
                                  <InputLabel htmlFor="yo">yo</InputLabel>
                                  <Input
                                    id="yo"
                                    placeholder={elem.yo}
                                    value={yo}
                                    onChange={(e) => setyo(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="tuu">tu</InputLabel>
                                  <Input
                                    id="tuu"
                                    placeholder={elem.tu}
                                    value={tuu}
                                    onChange={(e) => settuu(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="el">el</InputLabel>
                                  <Input
                                    id="el"
                                    placeholder={elem.el}
                                    value={el}
                                    onChange={(e) => setel(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="ella">ella</InputLabel>
                                  <Input
                                    id="ella"
                                    placeholder={elem.ella}
                                    value={ella}
                                    onChange={(e) => setella(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="esa">esa</InputLabel>
                                  <Input
                                    id="esa"
                                    placeholder={elem.esa}
                                    value={esa}
                                    onChange={(e) => setesa(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="nosotros">
                                    nosotros
                                  </InputLabel>
                                  <Input
                                    id="nosotros"
                                    placeholder={elem.nosotros}
                                    value={nosotros}
                                    onChange={(e) =>
                                      setnosotros(e.target.value)
                                    }
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="nosotras">
                                    nosotras
                                  </InputLabel>
                                  <Input
                                    id="nosotras"
                                    placeholder={elem.nosotras}
                                    value={nosotras}
                                    onChange={(e) =>
                                      setnosotras(e.target.value)
                                    }
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="vosotros">
                                    vosotros
                                  </InputLabel>
                                  <Input
                                    id="vosotros"
                                    placeholder={elem.vosotros}
                                    value={vosotros}
                                    onChange={(e) =>
                                      setvosotros(e.target.value)
                                    }
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="vosotras">
                                    vosotras
                                  </InputLabel>
                                  <Input
                                    id="vosotras"
                                    placeholder={elem.vosotras}
                                    value={vosotras}
                                    onChange={(e) =>
                                      setvosotras(e.target.value)
                                    }
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="ellos">ellos</InputLabel>
                                  <Input
                                    id="ellos"
                                    placeholder={elem.ellos}
                                    value={ellos}
                                    onChange={(e) => setellos(e.target.value)}
                                  />
                                </FormControl>
                                <FormControl>
                                  <InputLabel htmlFor="ellas">ellas</InputLabel>
                                  <Input
                                    id="ellas"
                                    placeholder={elem.ellas}
                                    value={ellas}
                                    onChange={(e) => setellas(e.target.value)}
                                  />
                                </FormControl>
                              </div>
                              <div className={styles.submitform}>
                                <Button
                                  variant="contained"
                                  onClick={() => editInputEs(elem._id)}
                                >
                                  edit
                                </Button>
                              </div>
                            </>
                          )}
                        </div>
                      )
                    )}
                  </ListItem>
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
