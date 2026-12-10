import { useState } from "react";
import { Paperclip, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const CONTACT_EMAIL = "contact@bstechnique.ma";

export function DevisForm() {
  const [files, setFiles] = useState<string[]>([]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `Société : ${data.get("societe")}`,
      `Contact : ${data.get("nom")}`,
      `Email : ${data.get("email")}`,
      `Téléphone : ${data.get("telephone")}`,
      `Procédé : ${data.get("procede")}`,
      `Matière : ${data.get("matiere")}`,
      `Quantité : ${data.get("quantite")}`,
      `Délai souhaité : ${data.get("delai")}`,
      "",
      "Description :",
      `${data.get("message")}`,
      "",
      files.length ? `Fichiers à joindre : ${files.join(", ")}` : "",
    ].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "Demande de devis technique",
    )}&body=${encodeURIComponent(body)}`;

    toast.success("Votre email de demande est prêt", {
      description: "Pensez à joindre vos plans (DXF, STEP, PDF) avant l'envoi.",
    });
  }

  return (
    <form onSubmit={handleSubmit} className="panel rounded-lg p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="societe" label="Société *" required placeholder="Nom de l'entreprise" />
        <Field name="nom" label="Nom du contact *" required placeholder="Prénom Nom" />
        <Field name="email" label="Email *" type="email" required placeholder="nom@societe.ma" />
        <Field name="telephone" label="Téléphone" placeholder="+212 ..." />
        <Field name="procede" label="Procédé" placeholder="Découpe laser, usinage CNC..." />
        <Field name="matiere" label="Matière" placeholder="Acier S235, inox 304, alu 6060" />
        <Field name="quantite" label="Quantité" placeholder="Prototype, 50 pièces, série..." />
        <Field name="delai" label="Délai souhaité" placeholder="2 semaines" />
      </div>

      <div className="mt-4 space-y-2">
        <Label htmlFor="message" className="label-tech">
          Description technique
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tolérances, traitements de surface, finitions, contraintes de montage..."
          className="bg-background/60"
        />
      </div>

      <div className="mt-4 space-y-2">
        <Label htmlFor="plans" className="label-tech">
          Plans / fichiers (DXF, DWG, STEP, IGES, PDF)
        </Label>
        <label
          htmlFor="plans"
          className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-border bg-background/40 px-4 py-5 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
        >
          <Paperclip className="h-4 w-4 text-primary" />
          {files.length ? files.join(", ") : "Sélectionner vos fichiers"}
        </label>
        <input
          id="plans"
          type="file"
          multiple
          className="sr-only"
          accept=".dxf,.dwg,.step,.stp,.igs,.iges,.pdf,.zip"
          onChange={(e) => setFiles(Array.from(e.target.files ?? []).map((f) => f.name))}
        />
      </div>

      <Button type="submit" size="lg" className="mt-6 w-full font-display text-base tracking-wide">
        <Send className="h-4 w-4" />
        Envoyer la demande de devis
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">
        Réponse sous 48 h ouvrées. Vos plans restent confidentiels.
      </p>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name} className="label-tech">
        {label}
      </Label>
      <Input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="bg-background/60"
      />
    </div>
  );
}
