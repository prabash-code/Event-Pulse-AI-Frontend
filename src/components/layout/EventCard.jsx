import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import { useNavigate } from 'react-router-dom';

const EventCard = () => {
  const navigate = useNavigate();

const openSelectedEvent = () => {
  console.log('Open selected event details');
  navigate('/event-page');
}


  return (
    <Card
      sx={{
        maxWidth: 310,
        width: '100%',
        borderRadius: 6,
        padding: 1.5,
        boxShadow: 'none',
        border: '1px solid #eeeeee',
        backgroundColor: '#ffffff',
      }}
    >
      {/* Event Poster */}
      <CardMedia
        component="img"
        image="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600"
        alt="Event poster"
        sx={{
          height: 278,
          borderRadius: 4,
          objectFit: 'cover',
        }}
      />
      <CardContent>
        <Typography
          variant="h6"
          sx={{
            fontSize: 18,
            fontWeight: 600,
            color: '#263238',
            mb: 0.5,
          }}
        >
          Summer Music Festival
        </Typography>
        <Box sx={{ mb: 1.5 }}>
          <Typography
            variant="body2"
            sx={{ color: '#64748b', fontSize: 12 }}
          >
            December 26, 2026 · 6.30 PM
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: '#64748b', fontSize: 12, mt: 0.3 }}
          >
            Colombo, Sri Lanka
          </Typography>
        </Box>

        <Divider sx={{ mb: 1.5 }} />

        {/* Price and Buy Button */}

          <Box>
            <Typography
              sx={{ fontSize: 11, color: '#64748b' }}
            >
              LKR
            </Typography>

            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 700,
                color: '#064e3b',
                lineHeight: 1.2,
              }}
            >
              5000.00
            </Typography>

            <Typography
              sx={{ fontSize: 10, color: '#94a3b8' }}
            >
              Upwards
            </Typography>
          </Box>
      </CardContent>
      <CardActions>
        <button className="bg-blue-700 hover:bg-blue-950 text-white font-semibold py-2 px-4 rounded-2xl" onClick={() => {openSelectedEvent()}}>
          Book Now
        </button>
      </CardActions>
    </Card>
  );


}
export default EventCard;