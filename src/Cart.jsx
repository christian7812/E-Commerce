import React from 'react'
import { useContext, useState } from 'react'
import { CartContext } from './CartContext';
import { Container, Typography, Grid, Card, Box, CardContent, CardActions, Button } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete'

const Cart = () => {

const {cart, setCart} = useContext(CartContext);

if(cart.length === 0) {
  <Container sx={{my: 10, textAlign: 'center'}}>
    <Typography variant='h1'>Your Cart Is Empty</Typography>
  </Container>
}

function removeItem(id) {
  setCart((prev) => 
  prev.filter((item) => item.id !== id)
  )
}

  return (
    <Box sx={{py: 5}}>
      <Container>
    <Typography sx={{fontWeight: 'bold', textAlign:'center', mt: 8, mb: 5}} variant='h3' gutterBottom>Shopping Cart</Typography>

<Grid container spacing={3}>
  {cart.map((item) => (
    <Grid key={item.id} size={{xs: 12, md: 4}}>
      <Card sx={{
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
        }}>

          <Box sx={
            {
              display: 'flex',
              alignContent: 'center',
              justifyContent: 'center',
              backgroundColor: 'white',
              height: 200,
              width: 350,
              p: 2
            }
          }>

            <Box component= "img" src= {item.image} alt= {item.title} sx={{maxHeight: '100%', maxWidth: '100%', objectFit: 'cover'}}></Box>

          </Box>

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
                {item.title}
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
                {item.description}
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  color: "#111",
                }}
              >
                ${item.price.toFixed(2)}
              </Typography>
            </CardContent>
        
        <CardActions sx={{display: 'flex', justifyContent: 'flex-end', flexGrow: 1}}>
        <Button onClick={() => removeItem(item.id)} variant='contained' sx={{backgroundColor: 'orange', mr: 'auto'}} startIcon={<DeleteIcon />}>Remove</Button>
        </CardActions>

      
      </Card>
    </Grid>
  ))}
</Grid> 

      </Container>
    </Box>
  )
}

export default Cart