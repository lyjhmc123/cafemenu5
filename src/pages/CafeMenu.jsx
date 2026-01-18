import { useState } from 'react';
import { Modal, Box, IconButton, createTheme, ThemeProvider } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { RevealOnScroll, SplitText } from '../components/string-tune';
import '../styles/cafe-menu.css';

// MUI Theme - Black & White minimalist
const theme = createTheme({
  palette: {
    primary: {
      main: '#000000',
    },
    background: {
      default: '#ffffff',
    },
  },
  typography: {
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
  },
  components: {
    MuiModal: {
      styleOverrides: {
        root: {
          zIndex: 1300,
        },
      },
    },
  },
});

// Menu Data
const menuItems = [
  {
    id: 1,
    name: 'Espresso',
    description: 'Rich espresso shot, bold crema',
    price: '$3.50',
    image: 'https://cdn.midjourney.com/ea1d538b-3b5c-4b59-b7bc-d153bfd01ce1/0_0.png',
  },
  {
    id: 2,
    name: 'Cappuccino',
    description: 'Espresso with steamed milk foam',
    price: '$4.00',
    image: 'https://cdn.midjourney.com/7883cfe5-8492-4a6c-b0b9-e5731469942f/0_0.png',
  },
  {
    id: 3,
    name: 'Latte',
    description: 'Espresso, silky milk, light foam',
    price: '$4.50',
    image: 'https://cdn.midjourney.com/56edc464-f1e5-46a2-8947-194050d0d7f4/0_0.png',
  },
  {
    id: 4,
    name: 'Mocha',
    description: 'Espresso, chocolate, steamed milk',
    price: '$4.80',
    image: 'https://cdn.midjourney.com/353f79ab-930a-44c3-9355-5e8ab3f31f87/0_0.png',
  },
];

// Menu Item Component
function MenuItem({ item, onClick }) {
  return (
    <div className="cafe-menu-item" onClick={() => onClick(item)}>
      <div className="cafe-menu-item-inner">
        <RevealOnScroll as="figure" className="cafe-menu-image" repeat>
          <img src={item.image} alt={item.name} />
        </RevealOnScroll>
        <div className="cafe-menu-info">
          <h3 className="cafe-menu-name">{item.name}</h3>
          <p className="cafe-menu-description">{item.description}</p>
          <p className="cafe-menu-price">{item.price}</p>
        </div>
      </div>
    </div>
  );
}

// Menu Detail Modal Component
function MenuModal({ item, open, onClose }) {
  if (!item) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="menu-modal-title"
      aria-describedby="menu-modal-description"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
          },
        },
      }}
    >
      <Box
        sx={{
          bgcolor: '#ffffff',
          border: '1px solid #000000',
          maxWidth: 600,
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          position: 'relative',
          outline: 'none',
        }}
      >
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            width: 40,
            height: 40,
            bgcolor: '#ffffff',
            border: '1px solid #000000',
            borderRadius: 0,
            zIndex: 1,
            '&:hover': {
              bgcolor: '#000000',
              color: '#ffffff',
            },
          }}
        >
          <CloseIcon />
        </IconButton>

        <Box
          sx={{
            width: '100%',
            aspectRatio: '4 / 3',
            overflow: 'hidden',
            borderBottom: '1px solid #000000',
          }}
        >
          <img
            src={item.image}
            alt={item.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </Box>

        <Box sx={{ p: 4 }}>
          <h2
            id="menu-modal-title"
            style={{
              fontSize: '1.5rem',
              fontWeight: 400,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              margin: '0 0 1rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid #000000',
            }}
          >
            {item.name}
          </h2>
          <p
            id="menu-modal-description"
            style={{
              fontSize: '1rem',
              fontWeight: 300,
              lineHeight: 1.8,
              color: '#333333',
              margin: '0 0 1.5rem',
            }}
          >
            {item.description}
          </p>
          <p
            style={{
              fontSize: '1.25rem',
              fontWeight: 400,
              letterSpacing: '0.1em',
              margin: 0,
            }}
          >
            {item.price}
          </p>
        </Box>
      </Box>
    </Modal>
  );
}

// Main Cafe Menu Component
export default function CafeMenu() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <div className="cafe-menu-wrapper">
        {/* Header */}
        <header className="cafe-menu-header">
          <SplitText
            as="h1"
            split="char"
            repeat
            className="site-title"
          >
            Classic Cafe Menu
          </SplitText>
          <h2 className="main-heading">CAFE MENU</h2>
          <p className="address">123 Classic Street, Coffee City, 12345</p>
        </header>

        {/* Menu Grid */}
        <main className="cafe-menu-grid">
          {menuItems.map((item) => (
            <MenuItem key={item.id} item={item} onClick={handleItemClick} />
          ))}
        </main>

        {/* Footer */}
        <footer className="cafe-menu-footer">
          <p>CRAFTED WITH CARE</p>
        </footer>

        {/* Detail Modal */}
        <MenuModal
          item={selectedItem}
          open={modalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </ThemeProvider>
  );
}
