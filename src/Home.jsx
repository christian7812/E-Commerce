import {CartContext} from "./CartContext";
import "./Home.css";
import headphone from "./assets/headphone.png";
import {Card, Typography, Box, CardContent, CardActions, Container, Grid, Button, IconButton} from '@mui/material'
import LatestProducts from "./assets/LatestProducts";
import {  useContext } from "react";
import  YouTubeIcon  from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';



function Home() {

const { addToCart } = useContext(CartContext);

const customerLinks = [
   "Privacy",
  "User Terms & Conditions",
  "Return Policy",
];
  
  return (
    <>
    <section className="hero-banner">
      <div className="hero-content">
        <span className="badge">🔥 New Collection 2026</span>

        <h1>Experience Premium<br /> Sound Quality</h1>

        <p>
          Discover the latest headphones, speakers, and audio accessories at
          unbeatable prices.
        </p>

        <div className="hero-buttons">
          <button className="shop-button">Shop Now</button>
          <button className="learn-button">Learn More</button>
        </div>
      </div>

      <div className="hero-image">
        <img
          className="headphone-image"
          src={headphone}
          alt="Headphone"
        />
      </div>
    </section>

  
<Box sx={{ py: 6, backgroundColor: "#f5f5f5" }}>
  <Container>
    <Typography
      variant="h4"
      sx={{
        fontWeight: "bold",
        mb: 4,
        textAlign: "center",
      }}
    >
      Latest Products
    </Typography>

    <Grid container spacing={4} alignItems="stretch">
      {LatestProducts.map((product) => (
        <Grid item xs={12} sm={6} md={4} key={product.id}>
          
          <Card
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              borderRadius: 3,
              overflow: "hidden",
              transition: "all 0.3s ease",
              boxShadow: 2,
              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: 8,
              },
            }}
          >
            
            {/* IMAGE SECTION */}
            <Box
              sx={{
                height: 220,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#fff",
                p: 2,
                width: 350
              }}
            >
              <Box
                component="img"
                src={product.image}
                alt={product.title}
                sx={{
                  maxHeight: "100%",
                  maxWidth: "100%",
                  objectFit: "cover",
                }}
              />
            </Box>

            {/* CONTENT */}
            <CardContent sx={{ flexGrow: 1 }}>
              
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 600,
                  mb: 1,
                  height: 48, 
                  overflow: "hidden",
                }}
              >
                {product.title}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  mb: 2,
                  height: 40,
                  overflow: "hidden",
                }}
              >
                {product.description}
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  color: "#111",
                }}
              >
                ${product.price.toFixed(2)}
              </Typography>
            </CardContent>

            {/* BUTTON */}
            <CardActions sx={{ p: 2 }}>
              <Button
                fullWidth
                onClick={() => addToCart(product)}
                sx={{
                  backgroundColor: "#ff9800",
                  color: "white",
                  fontWeight: "bold",
                  borderRadius: 2,
                  py: 1,
                  transition: "0.3s",
                  "&:hover": {
                    backgroundColor: "#e68900",
                    transform: "scale(1.02)",
                  },
                }}
              >
                Add to Cart
              </Button>
            </CardActions>

          </Card>
        </Grid>
      ))}
    </Grid>
  </Container>
</Box>



{/* Footer */}

<Box sx={{backgroundColor: 'hsl(0, 0%, 0%)', padding: 5}}>
  <Container>
    <Grid container spacing={5} sx={{color:'#ffffff'}}>
      <Grid size={{xs: 12, md: 3}}>
     <Typography variant="h3" sx={{fontWeight: 'bold'}}>Shopify</Typography>
     <Typography variant="body2" sx={{marginTop: 2, fontWeight: 'bold'}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat, quaerat sapiente? 
      Accusantium, architecto officia. 
      Aliquam nobis dolor rerum magni eos, expedita, nihil, beatae corrupti quod similique possimus dignissimos animi ipsum!</Typography>

<IconButton sx={{color: 'red'}}>
  <YouTubeIcon fontSize= 'large'/>
</IconButton>
<IconButton sx={{color: '#ffffff'}}>
  <InstagramIcon fontSize= 'large'/>
</IconButton>
<IconButton sx={{color: 'blue'}}>
  <LinkedInIcon fontSize= 'large'/>
</IconButton>

<IconButton sx={{color: 'blue'}}>
  <FacebookIcon fontSize= 'large'/>
</IconButton>

<IconButton sx={{color: '#ffffff'}}>
  <XIcon fontSize= 'large'/>
</IconButton>

<IconButton sx={{color: 'green'}}>
  <WhatsAppIcon fontSize= 'large'/>
</IconButton>
      </Grid>


  <Grid size={{xs: 12, md: 3}}>
     <Typography variant="h5" sx={{fontWeight: 'bold'}}>Company</Typography>
     <Typography variant="body2" sx={{marginTop: 2, fontWeight: 'bold',  px: 1, py: 0.5, transition: "0.3s",'&:hover':{backgroundColor: 'white', px: 2, py: 1, color: 'black'}}}>About Us</Typography>
     <Typography variant="body2" sx={{marginTop: 2, fontWeight: 'bold',  px: 1, py: 0.5, transition: "0.3s", '&:hover':{backgroundColor: 'white', px: 2, py: 1, color: 'black'}}}>Blog</Typography>
      <Typography variant="body2" sx={{marginTop: 2, fontWeight: 'bold',  px: 1, py: 0.5, transition: "0.3s", '&:hover':{backgroundColor: 'white', px: 2, py: 1, color: 'black'}}}>Contact Us</Typography>
     <Typography variant="body2" sx={{marginTop: 2, fontWeight: 'bold',  px: 1, py: 0.5, transition: "0.3s", '&:hover':{backgroundColor: 'white', px: 2, py: 1, color: 'black'}}}>Career</Typography>
      </Grid>


      <Grid  size={{xs: 12, md: 3}}>
     <Typography variant="h5" sx={{fontWeight: 'bold', marginTop: 2}}>Our Information</Typography>
    <Typography variant="body2" sx={{fontWeight: 'bold', marginTop: 2,  px: 1, py: 0.5, transition: "0.3s", '&:hover':{backgroundColor: 'white', px: 2, py: 1, color: 'black'}}}>Privacy</Typography>
    <Typography variant="body2" sx={{fontWeight: 'bold', marginTop: 2,  px: 1, py: 0.5, transition: "0.3s",'&:hover':{backgroundColor: 'white', px: 2, py: 1, color: 'black'}}}>User Terms & Conditions</Typography>
    <Typography variant="body2" sx={{fontWeight: 'bold', marginTop: 2, px: 1, py: 0.5, transition: "0.3s",'&:hover':{backgroundColor: 'white', px: 2, py: 1, color: 'black'}}}>Retun Policy</Typography>
     </Grid>

    <Grid size={{xs: 12, md: 3}}>
      <Typography variant="h5" sx={{fontWeight: 'bold', mt: 2}}>Customer Services</Typography>

      {customerLinks.map((item, index) => (
        <Typography key={index} variant="body2" sx={{
          fontWeight: 'bold',
          mt: 2,
          px: 2,
            py: 0.5,
          cursor: 'pointer',
          transition: "0.3s",
          "&:hover":{
            backgroundColor: 'white',
            color: 'black',
            paddingLeft: '5px',
            px: 2,
            py: 1
          }
        }}>{item}</Typography>
      ))}
    </Grid>
    

    </Grid>
  </Container>

 <hr style={{marginTop: 20}} />

 <Container sx={{marginTop: 3}}>
  <Typography variant="body1" sx={{color: 'white'}}> © 2026 Shopify. All rights reserved.</Typography>
 </Container>
</Box>
   
    </>
  );
}

export default Home;