
import "./styles.css";
import { RootLayoutProps } from "@akanjs/client";
import { System } from "@akanjs/ui";
import { env } from "@qwasdjxc/env/env.client";
import { fetch } from "@qwasdjxc/client";


export const metadata = { title: "qwasdjxc" };

export default function Layout({ children, params }: RootLayoutProps) {
  return (
    <System.Provider
      of={Layout}
      appName="qwasdjxc"
      params={params}
      head={<link rel="icon" href="/favicon.ico" />}
      // className="bg-base-100"
      env={env}
    >
      {children}
    </System.Provider>
  );
}
  