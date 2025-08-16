import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"

export default function InfoBox({info}){

    const INIT_URL=
    "https://images.unsplash.com/photo-1711290120181-e3f54622a65f?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aGF6eSUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
     
    return(
    <div className="InfoBox">
    
    <div className='cardContainer'>
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={INIT_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
          <p>Temperature: {info.temp}&deg;C</p>
          <p>Humidity: {info.humidity}</p>
          <p>Min Temperature: {info.tempMin}&deg;C</p>
          <p>Max Temperature: {info.tempMax}&deg;C</p>
          <div>The weather can be described as <i>{info.weather}</i> and feels like: {info.feelsLike}&deg;C</div>
        </Typography>
      </CardContent>
      
    </Card>
    </div>
     </div>
    );
}