export async function waitForDialogOpening(dialog) {
  await dialog.evaluate(async (element) => {
    await Promise.all(
      element.getAnimations().map((animation) => animation.finished),
    );
  });
}

export async function until(test) {
  for (let i = 0; i < 50; i++) {
    try {
      return await test();
    } catch (error) {
      if (i === 49) throw error;
      await new Promise((r) => setTimeout(r, 100));
    }
  }
}
