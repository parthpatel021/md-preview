import * as assert from "assert";
import * as vscode from "vscode";

suite("md-preview", () => {
	test("activates and registers the preview command", async () => {
		const extension = vscode.extensions.getExtension("ParthPatel.md-preview");
		assert.ok(extension, "extension not found");
		await extension.activate();

		const commands = await vscode.commands.getCommands(true);
		assert.ok(commands.includes("md-preview.openPreview"));
	});

	test("opens a preview for a Markdown file", async () => {
		const document = await vscode.workspace.openTextDocument({
			language: "markdown",
			content: "# Hello\n\nSome *text*.",
		});
		await vscode.window.showTextDocument(document);
		await vscode.commands.executeCommand("md-preview.openPreview");

		const previewOpen = () =>
			vscode.window.tabGroups.all
				.flatMap(group => group.tabs)
				.some(tab => tab.label === "Markdown Preview");
		for (let i = 0; i < 20 && !previewOpen(); i++) {
			await new Promise(resolve => setTimeout(resolve, 100));
		}
		assert.ok(previewOpen(), "preview tab not opened");
	});
});
