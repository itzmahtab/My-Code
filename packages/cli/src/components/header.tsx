export function Header() {
  return (
    <box alignItems="center" justifyContent="center">
      <box
        flexDirection="row"
        justifyContent="center"
        gap={0.5}
        alignItems="flex-end"
      >
        <ascii-font font="tiny" text="My " color="cyan" />
        <ascii-font font="tiny" text="Code" color="gray" />
      </box>
    </box>
  );
}
