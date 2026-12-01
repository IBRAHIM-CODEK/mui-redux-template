import { Button, Stack, Typography } from "@mui/material";
import toast from "react-hot-toast";

export default function App() {
  return (
    <Stack className="items-center justify-center w-screen h-screen bg-blue-50 p-10">
      <Stack className="max-w-7xl mx-auto" spacing={10}>
        <Typography variant="h3" component={"h1"}>
          React template containing MUI, React Router, Tailwind, Redux, RTK Query, Formik, Yup,
          React Hot Toast and a folder structure
        </Typography>
        <Stack direction={"row"} spacing={2} className="w-full items-center justify-center">
          <Button color="success" variant="outlined" onClick={() => toast.success("Success")}>
            Success Notification
          </Button>
          <Button color="error" variant="outlined" onClick={() => toast.error("Error")}>
            Error Notification
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
}
