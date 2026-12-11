import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  Edit,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { Button } from "@vnuiraguru/dashboard-ui";


export default function ButtonPage() {
  return (
   <div className="space-y-10 p-6">

      {/* ==============================
          SOLID VARIANTS
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Solid Buttons
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button variant="primary">
            Primary
          </Button>

          <Button variant="secondary">
            Secondary
          </Button>

          <Button variant="success">
            Success
          </Button>

          <Button variant="danger">
            Danger
          </Button>

          <Button variant="warning">
            Warning
          </Button>

          <Button variant="info">
            Info
          </Button>

          <Button variant="dark">
            Dark
          </Button>

          <Button variant="light">
            Light
          </Button>

        </div>
      </section>


      {/* ==============================
          OUTLINE VARIANTS
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Outline Buttons
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button variant="primary" outline>
            Primary
          </Button>

          <Button variant="secondary" outline>
            Secondary
          </Button>

          <Button variant="success" outline>
            Success
          </Button>

          <Button variant="danger" outline>
            Danger
          </Button>

          <Button variant="warning" outline>
            Warning
          </Button>

          <Button variant="info" outline>
            Info
          </Button>

          <Button variant="dark" outline>
            Dark
          </Button>

          <Button variant="light" outline>
            Light
          </Button>

        </div>
      </section>


      {/* ==============================
          SMALL BUTTONS
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Small Buttons
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button size="sm" variant="primary">
            Small
          </Button>

          <Button size="sm" variant="secondary">
            Small
          </Button>

          <Button size="sm" variant="success">
            Small
          </Button>

          <Button size="sm" variant="danger">
            Small
          </Button>

        </div>
      </section>


      {/* ==============================
          MEDIUM BUTTONS
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Medium Buttons
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button size="md" variant="primary">
            Medium
          </Button>

          <Button size="md" variant="secondary">
            Medium
          </Button>

          <Button size="md" variant="success">
            Medium
          </Button>

          <Button size="md" variant="danger">
            Medium
          </Button>

        </div>
      </section>


      {/* ==============================
          LARGE BUTTONS
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Large Buttons
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button size="lg" variant="primary">
            Large
          </Button>

          <Button size="lg" variant="secondary">
            Large
          </Button>

          <Button size="lg" variant="success">
            Large
          </Button>

          <Button size="lg" variant="danger">
            Large
          </Button>

        </div>
      </section>


      {/* ==============================
          LEFT ICON
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Icon Left
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button
            variant="primary"
            iconLeft={<Save size={18} />}
          >
            Save
          </Button>

          <Button
            variant="success"
            iconLeft={<Check size={18} />}
          >
            Approve
          </Button>

          <Button
            variant="danger"
            iconLeft={<Trash2 size={18} />}
          >
            Delete
          </Button>

          <Button
            variant="secondary"
            iconLeft={<Edit size={18} />}
          >
            Edit
          </Button>

        </div>
      </section>


      {/* ==============================
          RIGHT ICON
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Icon Right
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button
            variant="primary"
            iconRight={<ArrowRight size={18} />}
          >
            Continue
          </Button>

          <Button
            variant="secondary"
            iconRight={<Download size={18} />}
          >
            Download
          </Button>

          <Button
            variant="success"
            iconRight={<Check size={18} />}
          >
            Submit
          </Button>

        </div>
      </section>


      {/* ==============================
          BOTH ICONS
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Left + Right Icon
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button
            variant="primary"
            iconLeft={<ArrowLeft size={18} />}
            iconRight={<ArrowRight size={18} />}
          >
            Continue
          </Button>

          <Button
            variant="secondary"
            iconLeft={<Upload size={18} />}
            iconRight={<ArrowRight size={18} />}
          >
            Upload File
          </Button>

        </div>
      </section>


      {/* ==============================
          ICON ONLY
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Icon Only
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button
            variant="primary"
            aria-label="Add"
            className="!px-3"
          >
            <Plus size={18} />
          </Button>

          <Button
            variant="secondary"
            aria-label="Edit"
            className="!px-3"
          >
            <Edit size={18} />
          </Button>

          <Button
            variant="danger"
            aria-label="Delete"
            className="!px-3"
          >
            <Trash2 size={18} />
          </Button>

          <Button
            variant="success"
            aria-label="Save"
            className="!px-3"
          >
            <Save size={18} />
          </Button>

        </div>
      </section>


      {/* ==============================
          OUTLINE + ICON
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Outline + Icons
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button
            variant="primary"
            outline
            iconLeft={<Plus size={18} />}
          >
            Add New
          </Button>

          <Button
            variant="success"
            outline
            iconLeft={<Check size={18} />}
          >
            Approve
          </Button>

          <Button
            variant="danger"
            outline
            iconLeft={<Trash2 size={18} />}
          >
            Delete
          </Button>

          <Button
            variant="secondary"
            outline
            iconRight={<ArrowRight size={18} />}
          >
            Next
          </Button>

        </div>
      </section>


      {/* ==============================
          FULL WIDTH
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Full Width Buttons
        </h3>

        <div className="space-y-3">

          <Button
            variant="primary"
            fullWidth
          >
            Primary Full Width
          </Button>

          <Button
            variant="success"
            fullWidth
            iconLeft={<Check size={18} />}
          >
            Submit Application
          </Button>

          <Button
            variant="danger"
            outline
            fullWidth
          >
            Delete Account
          </Button>

        </div>
      </section>


      {/* ==============================
          STATES
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Button States
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button variant="primary">
            Normal
          </Button>

          <Button
            variant="primary"
            disabled
          >
            Disabled
          </Button>

          <Button
            variant="primary"
            loading
          >
            Save
          </Button>

        </div>
      </section>


      {/* ==============================
          LINKS
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Link Buttons
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button
            href="/about"
            variant="primary"
          >
            About
          </Button>

          <Button
            href="/contact"
            variant="secondary"
            outline
          >
            Contact
          </Button>

          <Button
            href="/dashboard"
            variant="success"
            iconRight={<ArrowRight size={18} />}
          >
            Dashboard
          </Button>

        </div>
      </section>


      {/* ==============================
          REAL WORLD EXAMPLES
      ============================== */}
      <section>
        <h3 className="mb-4 text-xl font-semibold">
          Real-world Examples
        </h3>

        <div className="flex flex-wrap gap-3">

          <Button
            variant="primary"
            iconLeft={<Plus size={18} />}
          >
            Create User
          </Button>

          <Button
            variant="secondary"
            iconLeft={<Edit size={18} />}
          >
            Edit Profile
          </Button>

          <Button
            variant="success"
            iconLeft={<Save size={18} />}
          >
            Save Changes
          </Button>

          <Button
            variant="danger"
            iconLeft={<Trash2 size={18} />}
          >
            Delete User
          </Button>

          <Button
            variant="secondary"
            outline
            iconRight={<Download size={18} />}
          >
            Export
          </Button>

        </div>
      </section>

    </div>
   
  );
}
