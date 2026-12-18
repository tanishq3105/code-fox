// features/dashboard/lib/nav-data.ts
import { DASHBOARD_ROUTES } from "./routes";
import {
  DashboardSquare01Icon,
  PullRequest,
  Github,
  Settings,
  RepositoryFreeIcons,
} from "@hugeicons/core-free-icons";

export const navMain = [
  {
    title: "Overview",
    url: DASHBOARD_ROUTES.overview,
    icon: DashboardSquare01Icon,
  },
  {
    title: "Repositories",
    url: DASHBOARD_ROUTES.repo,
    icon: RepositoryFreeIcons,
  },
  {
    title: "Pull Requests",
    url: DASHBOARD_ROUTES.pullRequest,
    icon: PullRequest,
  },
  { title: "Github App", url: DASHBOARD_ROUTES.github, icon: Github },
  { title: "Settings", url: DASHBOARD_ROUTES.settings, icon: Settings },
];
