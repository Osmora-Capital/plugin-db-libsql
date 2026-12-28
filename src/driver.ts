import { defineDatabaseDriver } from "@osmoramails/plugin-sdk";

export default defineDatabaseDriver({
	driver: "libsql",
	load: () => import("@libsql/client"),
});
