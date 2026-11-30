import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Container,
  Divider,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import TerminalOutlinedIcon from "@mui/icons-material/TerminalOutlined";

interface FolderNode {
  path: string;
  tag: string;
  summary: string;
  rule: string;
  files: string[];
}

const FOLDER_NODES: FolderNode[] = [
  {
    path: "src/app/",
    tag: "Core Wiring",
    summary:
      "Application-level plumbing that binds store, base RTK Query API, providers, and router.",
    rule: "Imports from features; features never import app internals except hooks & base api.",
    files: ["api.ts", "store.ts", "hooks.ts", "providers.tsx", "router.tsx"],
  },
  {
    path: "src/features/",
    tag: "Domain Slices",
    summary:
      "Self-contained business modules with co-located endpoints, Yup schemas, forms, tables, and pages.",
    rule: "Expose only public exports via index.ts—never deep-import another feature.",
    files: [
      "api/usersApi.ts",
      "components/UserForm.tsx",
      "pages/UsersPage.tsx",
      "schemas.ts",
      "index.ts",
    ],
  },
  {
    path: "src/components/",
    tag: "Shared UI",
    summary:
      "Reusable Formik-bound MUI inputs, DataGrid wrappers, and confirmation dialogs used across 2+ features.",
    rule: "Promote components here only when reused by multiple features.",
    files: [
      "form/FormTextField.tsx",
      "form/FormDatePicker.tsx",
      "DataTable.tsx",
      "ConfirmDialog.tsx",
    ],
  },
  {
    path: "src/layouts/ & theme/",
    tag: "Shell & Tokens",
    summary:
      "Route shells (MainLayout, AuthLayout) and MUI theme configured with Tailwind v4 CSS cascade layers.",
    rule: "Layer order: theme, base, mui, components, utilities.",
    files: ["layouts/MainLayout.tsx", "layouts/AuthLayout.tsx", "theme/index.ts"],
  },
];

const STACK_ITEMS = [
  { name: "Vite+", detail: "Rolldown bundler, Oxlint & Oxfmt unified CLI" },
  { name: "React 19 + TS", detail: "Strict verbatimModuleSyntax & @/ path alias" },
  { name: "MUI + DataGrid + Pickers", detail: "StyledEngineProvider with CSS layer order" },
  { name: "Tailwind CSS v4", detail: "Zero-config @tailwindcss/vite plugin" },
  { name: "Redux Toolkit + RTK Query", detail: "Endpoint injection per feature slice" },
  { name: "Formik + Yup", detail: "Declarative schema validation & field adapters" },
  { name: "React Router", detail: "Centralized route table in src/app/router.tsx" },
];

const STARTER_STEPS = [
  "Copy .env.example to .env and set VITE_API_URL",
  "Create your first domain folder inside src/features/<domain>/",
  "Inject RTK Query endpoints into src/app/api.ts via api.injectEndpoints()",
  "Register new feature routes in src/app/router.tsx",
  "Replace this intro screen in src/App.tsx and run vp check --fix",
];

export default function App() {
  const [selectedFolder, setSelectedFolder] = useState<FolderNode>(FOLDER_NODES[0]);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({ 0: true });

  const handleCopy = async (cmd: string) => {
    await navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 1800);
  };

  const toggleStep = (index: number) => {
    setCheckedSteps((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "grey.50",
        color: "grey.900",
        py: 5,
        px: 2,
      }}
    >
      <Container maxWidth="lg">
        {/* Hero Header */}
        <Paper
          elevation={0}
          className="animate-reveal"
          sx={{
            border: 1,
            borderColor: "grey.200",
            bgcolor: "background.paper",
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            mb: 3,
            animationDelay: "0ms",
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              gap: 2,
              mb: 2,
            }}
          >
            <Chip
              icon={<RocketLaunchOutlinedIcon fontSize="small" />}
              label="Feature-Sliced Vite+ Starter Template"
              size="small"
              variant="outlined"
              className="animate-pulse-slow"
              sx={{ fontFamily: "monospace", fontSize: "0.75rem" }}
            />
            <Typography variant="caption" sx={{ fontFamily: "monospace", color: "text.secondary" }}>
              alias: @/* → ./src/*
            </Typography>
          </Stack>

          <Typography
            variant="h4"
            component="h1"
            sx={{ fontWeight: 700, letterSpacing: "-0.02em", mb: 1 }}
          >
            React Feature Architecture Template
          </Typography>
          <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: "42rem", mb: 3 }}>
            Pre-wired with strict TypeScript, Material UI + Tailwind v4 CSS layers, Redux Toolkit
            Query endpoint injection, Formik + Yup validation, and Vite+ unified linting &
            formatting.
          </Typography>

          {/* Quick CLI Commands */}
          <Stack direction={{ xs: "column", sm: "row" }} sx={{ gap: 1.5 }}>
            {["vp dev", "vp check --fix", "vp build"].map((cmd) => (
              <Paper
                key={cmd}
                elevation={0}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1.5,
                  px: 1.75,
                  py: 1,
                  border: 1,
                  borderColor: "grey.800",
                  bgcolor: "grey.900",
                  color: "grey.100",
                  borderRadius: 2,
                  fontFamily: "monospace",
                  fontSize: "0.875rem",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <TerminalOutlinedIcon fontSize="small" sx={{ color: "success.light" }} />
                  <span>{cmd}</span>
                </Box>
                <Tooltip title={copiedCmd === cmd ? "Copied!" : "Copy command"}>
                  <IconButton
                    size="small"
                    onClick={() => handleCopy(cmd)}
                    sx={{ color: "grey.400", "&:hover": { color: "common.white" } }}
                  >
                    {copiedCmd === cmd ? (
                      <ContentCopyIcon fontSize="small" sx={{ color: "success.light" }} />
                    ) : (
                      <ContentCopyIcon fontSize="small" />
                    )}
                  </IconButton>
                </Tooltip>
              </Paper>
            ))}
          </Stack>
        </Paper>

        {/* Main Grid: Interactive Architecture Explorer + Stack */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "repeat(12, 1fr)" },
            gap: 3,
            mb: 3,
          }}
        >
          {/* Interactive Directory Explorer */}
          <Paper
            elevation={0}
            className="animate-reveal"
            sx={{
              gridColumn: { xs: "span 1", lg: "span 7" },
              border: 1,
              borderColor: "grey.200",
              bgcolor: "background.paper",
              p: 3,
              borderRadius: 3,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              animationDelay: "100ms",
            }}
          >
            <Box>
              <Stack direction="row" sx={{ alignItems: "center", gap: 1, mb: 0.5 }}>
                <FolderOutlinedIcon fontSize="small" sx={{ color: "text.primary" }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Interactive Architecture Guide
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                Select a directory to inspect its boundary rules and starter files.
              </Typography>

              <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, mb: 2.5 }}>
                {FOLDER_NODES.map((node) => {
                  const active = selectedFolder.path === node.path;
                  return (
                    <Button
                      key={node.path}
                      size="small"
                      variant={active ? "contained" : "outlined"}
                      onClick={() => setSelectedFolder(node)}
                      sx={{
                        fontFamily: "monospace",
                        textTransform: "none",
                        transition: "all 200ms ease",
                      }}
                    >
                      {node.path}
                    </Button>
                  );
                })}
              </Stack>

              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  border: 1,
                  borderColor: "grey.200",
                  bgcolor: "grey.50",
                  transition: "all 200ms ease",
                }}
              >
                <Stack
                  direction="row"
                  sx={{ justifyContent: "space-between", alignItems: "center", mb: 1 }}
                >
                  <Typography variant="subtitle1" sx={{ fontFamily: "monospace", fontWeight: 700 }}>
                    {selectedFolder.path}
                  </Typography>
                  <Chip label={selectedFolder.tag} size="small" />
                </Stack>

                <Typography variant="body2" sx={{ color: "text.primary", mb: 1.5 }}>
                  {selectedFolder.summary}
                </Typography>

                <Typography
                  variant="caption"
                  component="div"
                  sx={{
                    p: 1.25,
                    borderRadius: 1,
                    bgcolor: "warning.50",
                    border: 1,
                    borderColor: "warning.light",
                    color: "warning.dark",
                    mb: 1.5,
                  }}
                >
                  <strong>Boundary Rule:</strong> {selectedFolder.rule}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "text.secondary",
                    display: "block",
                    mb: 0.75,
                  }}
                >
                  Included Files
                </Typography>
                <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
                  {selectedFolder.files.map((file) => (
                    <Chip
                      key={file}
                      label={file}
                      size="small"
                      variant="outlined"
                      sx={{
                        fontFamily: "monospace",
                        fontSize: "0.75rem",
                        bgcolor: "background.paper",
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            </Box>
          </Paper>

          {/* Pre-configured Stack */}
          <Paper
            elevation={0}
            className="animate-reveal"
            sx={{
              gridColumn: { xs: "span 1", lg: "span 5" },
              border: 1,
              borderColor: "grey.200",
              bgcolor: "background.paper",
              p: 3,
              borderRadius: 3,
              animationDelay: "200ms",
            }}
          >
            <Stack direction="row" sx={{ alignItems: "center", gap: 1, mb: 0.5 }}>
              <LayersOutlinedIcon fontSize="small" sx={{ color: "text.primary" }} />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Pre-Wired Stack
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
              Configured to work together without CSS specificity or type conflicts.
            </Typography>

            <Stack divider={<Divider flexItem />} sx={{ gap: 1.25 }}>
              {STACK_ITEMS.map((item) => (
                <Box key={item.name} sx={{ pt: 0.5, "&:first-of-type": { pt: 0 } }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "text.primary" }}>
                    {item.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    {item.detail}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Box>

        {/* Bottom Checklist */}
        <Paper
          elevation={0}
          className="animate-reveal"
          sx={{
            border: 1,
            borderColor: "grey.200",
            bgcolor: "background.paper",
            p: 3,
            borderRadius: 3,
            animationDelay: "300ms",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
            First-Run Checklist
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mb: 1.5 }}>
            Track your setup steps when spinning up a new repository from this template.
          </Typography>

          <Stack sx={{ gap: 0.5 }}>
            {STARTER_STEPS.map((step, idx) => (
              <Box
                key={step}
                onClick={() => toggleStep(idx)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  px: 1,
                  py: 0.5,
                  borderRadius: 1.5,
                  cursor: "pointer",
                  transition: "background-color 150ms ease",
                  "&:hover": { bgcolor: "grey.50" },
                }}
              >
                <Checkbox size="small" checked={Boolean(checkedSteps[idx])} />
                <Typography
                  variant="body2"
                  sx={{
                    textDecoration: checkedSteps[idx] ? "line-through" : "none",
                    color: checkedSteps[idx] ? "text.disabled" : "text.primary",
                  }}
                >
                  {step}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
