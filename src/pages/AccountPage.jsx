import { Box, Paper, Typography, Avatar, Stack, Divider, Chip } from '@mui/material';
import { 
  Email as EmailIcon, 
  Work as WorkIcon, 
  Phone as PhoneIcon, 
  Cake as CakeIcon 
} from '@mui/icons-material';

export default function AccountPage({ user }) {
  const initials = `${user.first_name?.[0] || ''}${user.second_name?.[0] || ''}`.toUpperCase();

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', p: 3 }}>
      <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 500, borderRadius: 3 }}>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
          <Avatar 
            sx={{ width: 80, height: 80, bgcolor: 'primary.main', fontSize: 32, mb: 2 }}
          >
            {initials}
          </Avatar>
          <Typography variant="h5" fontWeight="bold" color="primary">
            {user.first_name} {user.second_name}
          </Typography>
          <Chip 
            label={user.specialization} 
            color="secondary" 
            size="small" 
            sx={{ mt: 1, fontWeight: 'medium' }} 
          />
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Stack spacing={2.5}>
          <InfoRow icon={<EmailIcon />} label="Email" value={user.email} />
          <InfoRow icon={<PhoneIcon />} label="Телефон" value={user.phone_number} />
          <InfoRow icon={<CakeIcon />} label="Дата рождения" value={user.birth_date} />
          <InfoRow icon={<WorkIcon />} label="ID сотрудника" value={`#${user.staffId}`} />
        </Stack>

      </Paper>
    </Box>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box sx={{ color: 'text.secondary', display: 'flex' }}>{icon}</Box>
      <Box sx={{ flex: 1 }}>
        <Typography variant="caption" color="text.secondary" display="block">
          {label}
        </Typography>
        <Typography variant="body1" fontWeight="medium">
          {value || '—'}
        </Typography>
      </Box>
    </Box>
  );
}