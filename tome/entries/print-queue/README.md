## Print Queue

A simulated print run uses Fancy Progress for completed sheets and Expander for paper and ink details. It does not contact a printer.

### Try it

Press **Print one sheet** to advance by one. When the count reaches the edition size, the action becomes **Start new run**. Open **Job details** without interrupting the job.

### Parameters

`copies` is the edition size, from 1 to 12 sheets in this demo. `spark` controls the highlight on the progress bar. The example owns the completed count and caps the displayed count at the current edition size. **Reset** restores the initial size and starts an empty job.
