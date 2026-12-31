import FrameWizardForm from "@/layouts/views/product-master/frame-master/FrameWizardForm";

export const metadata = {
  title: "Add Frame | Optechular",
  description: "Add a new frame using the 4-step wizard.",
};

export default function AddFramePage() {
  return <FrameWizardForm mode="add" />;
}
