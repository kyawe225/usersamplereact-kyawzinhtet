export function ErrorComponent({ errors }: { errors: string[] }) {
  return (
    <div>
      {errors.map((p, index) => (
        <ErrorComponentLines error={p} key={index} />
      ))}
    </div>
  );
}

function ErrorComponentLines({ error, key }: { error: string; key: number }) {
  return (
    <li key={key} className="list-style-type-none">
      {error}
    </li>
  );
}
