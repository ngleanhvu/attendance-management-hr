import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const Section = ({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) => (
    <Box sx={{ p: 2, borderRadius: 2, bgcolor: "#fafafa", mb: 2 }}>
        <Typography fontWeight={600} mb={1}>
            {title}
        </Typography>
        <Stack spacing={1.5}>{children}</Stack>
    </Box>
);

export default Section;