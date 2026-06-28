/* Lecture notes — Deep Learning I: Neural Networks
   Each topic: {id, week, title, blurb, lead, html}  (html may contain markup) */
window.NOTES = [

/* ============ W1 ============ */
{
  id:"why-dl", week:"Week 1", title:"Why Deep Learning?",
  blurb:"Features → representations, the UAT, and when to use DL vs classical ML.",
  lead:"The shift from <b>hand-crafted features</b> to <b>learned representations</b> — the single idea that defines modern deep learning.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>Hand-crafted features don't scale.</b> SIFT/HOG/BoW work on tabular data but break on images, audio, text. Classical ML plateaus as data grows because the features are the ceiling.</li>
    <li><b>Representation learning is the paradigm shift.</b> Deep nets learn a hierarchy automatically: <span class="m">edges → textures → parts → objects</span>. Nobody programs this — it emerges from end-to-end training.</li>
    <li><b>Universal Approximation Theorem (UAT):</b> a network with enough neurons can approximate any continuous function — but it says nothing about <i>how many</i> neurons, how to train, or how much data you need.</li>
  </ul></div>

  <h2>Classical ML vs Deep Learning</h2>
  <p>Classical ML pipeline: raw data → <b>manual feature engineering</b> → model. The features are a fixed ceiling — more data can't improve a representation that is already maxed out.</p>
  <p>Deep learning: raw data → <b>end-to-end learned features</b> → prediction. As data grows, the learned representations get richer, so performance keeps improving (the “Andrew Ng” scaling plot).</p>

  <table class="tbl">
    <tr><th>Use Deep Learning when…</th><th>Use Classical ML when…</th></tr>
    <tr><td>Large, unstructured data (images, text, audio)</td><td>Small tabular datasets (&lt; ~10K rows)</td></tr>
    <tr><td>Plenty of compute (GPU)</td><td>Interpretability matters</td></tr>
    <tr><td>Complex patterns, transfer learning available</td><td>Limited compute / need a fast baseline</td></tr>
  </table>
  <p>The decision framework is a 2×2: <b>data size</b> × <b>data type</b>.</p>

  <h2>Why 2012 (AlexNet) was a turning point</h2>
  <p>None of AlexNet's ideas were new individually. The breakthrough was the <b>combination</b>: deep architecture + ReLU + GPU training + dropout + large labelled data (ImageNet).</p>

  <div class="callout trap"><span class="tag">Exam trap</span>
  The UAT proves a solution <i>exists</i> — not that NNs are always better than SVMs, easier to train, or more parameter-efficient. With only 500 images you'd use classical ML or transfer learning, not a CNN from scratch (it would overfit).</div>`
},

/* ============ W2S1 ============ */
{
  id:"perceptron-mlp", week:"Week 2", title:"Perceptron → MLP",
  blurb:"Neurons, activation functions, depth, and why XOR needs a hidden layer.",
  lead:"How a single neuron (logistic regression) becomes a multi-layer perceptron capable of arbitrary decision boundaries.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>A neuron is logistic regression:</b> weighted sum + bias + activation. One neuron = one straight decision boundary.</li>
    <li><b>Activations add non-linearity.</b> Without them, stacking layers does nothing: <span class="m">linear ∘ linear = linear</span>.</li>
    <li><b>Depth builds complexity:</b> one layer = lines, two = shapes, three = (almost) anything.</li>
    <li><b>XOR proves depth matters:</b> a single perceptron can't solve it (not linearly separable); a 2-2-1 MLP can.</li>
  </ul></div>

  <h2>The forward pass</h2>
  <div class="formula">z = W·x + b      a = activation(z)      (repeat per layer)</div>
  <p>Multiply by weights, add bias, apply activation — repeat for every layer.</p>

  <h2>Why activations are essential</h2>
  <p>Matrix multiplication is associative: <span class="m">W₁₀₀·…·W₁ = W</span>, one single matrix. No matter how many <i>linear</i> layers you stack, the result is one linear transformation. A non-linear activation between layers breaks this chain and unlocks expressive power.</p>

  <h2>Activation cheat-sheet</h2>
  <table class="tbl">
    <tr><th>Function</th><th>Range</th><th>Use</th><th>Watch out</th></tr>
    <tr><td>Sigmoid</td><td>(0, 1)</td><td>Binary output (probability)</td><td>Vanishing gradients (max deriv 0.25)</td></tr>
    <tr><td>Tanh</td><td>(−1, 1)</td><td>Older hidden layers</td><td>Also saturates</td></tr>
    <tr><td>ReLU</td><td>[0, ∞)</td><td><b>Default for hidden layers</b></td><td>Dying ReLU</td></tr>
    <tr><td>Leaky ReLU</td><td>(−∞, ∞)</td><td>Fixes dying ReLU</td><td>Extra hyperparameter (slope)</td></tr>
  </table>

  <h2>XOR &amp; the AI winter</h2>
  <p>Minsky &amp; Papert (1969) showed a perceptron can't solve XOR. The fix — a hidden layer + backprop — was conceptually simple but not developed until 1986, a 17-year gap. In a 2-2-1 MLP, each hidden neuron learns one separating line; the output neuron combines them with an AND/OR-like operation.</p>

  <div class="callout trap"><span class="tag">Exam trap</span>
  Output layer = sigmoid (binary) / softmax (multi-class). Hidden layers = ReLU. Sigmoid in hidden layers causes vanishing gradients in deep nets.</div>`
},

/* ============ W2S2 ============ */
{
  id:"backprop", week:"Week 2", title:"Backpropagation &amp; Computational Graphs",
  blurb:"The chain rule, the four-step training loop, and gradient flow.",
  lead:"Backprop is reverse-mode automatic differentiation: it turns one hard global gradient into many easy local products.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>The chain rule decomposes gradients</b> into a product of simple local gradients.</li>
    <li><b>Computational graphs make it systematic:</b> forward pass stores intermediates; backward pass propagates gradients right→left, multiplying upstream × local at each node.</li>
    <li><b>Gradient flow decides what's trainable.</b> Sigmoid's 0.25 max derivative vanishes through depth; ReLU's gradient of 1 flows unchanged — ReLU enabled deep learning.</li>
  </ul></div>

  <h2>The chain rule</h2>
  <div class="formula">∂L/∂w = (∂L/∂ŷ)·(∂ŷ/∂h)·(∂h/∂z)·(∂z/∂w)</div>
  <p>Each factor is a simple local gradient. For a node <span class="m">f = a·b</span>, ∂f/∂a = b (the <i>other</i> input) — which is exactly why the forward-pass values must be stored for the backward pass.</p>

  <h2>The four steps (same loop for every architecture)</h2>
  <ol>
    <li><b>Forward pass</b> — compute the prediction ŷ.</li>
    <li><b>Compute the loss</b> L.</li>
    <li><b>Backward pass</b> — compute ∂L/∂w for every weight.</li>
    <li><b>Update:</b> <span class="m">w ← w − η·∂L/∂w</span>. Repeat.</li>
  </ol>

  <h2>Worked example (exam favourite)</h2>
  <div class="formula">L = (wx + b − y)²,   w=2, x=3, b=1, y=5
Forward:  wx=6 → wx+b=7 → (wx+b−y)=2 → L=4
Let u = wx+b−y = 2
∂L/∂u = 2u = 4
∂L/∂w = 4·x = 12      ∂L/∂b = 4·1 = 4</div>

  <h2>Vanishing gradients, quantified</h2>
  <p>Sigmoid max gradient = 0.25. After 10 layers: 0.25¹⁰ ≈ 10⁻⁶. After 20: ≈ 10⁻¹² — early layers can't learn. ReLU: 1¹⁰ = 1, gradients flow unchanged.</p>

  <div class="callout"><span class="tag">PyTorch</span> <span class="m">loss.backward()</span> traverses the graph in reverse and stores ∂L/∂w in each tensor's <span class="m">.grad</span> attribute (for every tensor with <span class="m">requires_grad=True</span>).</div>

  <div class="callout trap"><span class="tag">Exam trap</span>
  Backprop does <b>not</b> require a convex loss. It does require stored forward-pass intermediates. Numerical gradient checking (finite differences) is a debugging tool, not how training computes gradients.</div>`
},

/* ============ W2S3 ============ */
{
  id:"loss-opt", week:"Week 2", title:"Loss Functions &amp; Optimization",
  blurb:"MSE vs cross-entropy, SGD/momentum/Adam, and LR schedules.",
  lead:"The loss shapes the gradient landscape; the optimizer decides how you descend it.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>MSE</b> for regression; <b>cross-entropy</b> for classification. CE's log penalty makes confident-wrong answers catastrophic.</li>
    <li><b>Momentum</b> tames oscillations; <b>Adam</b> = momentum + RMSProp + bias correction. Start with Adam, lr = 0.001.</li>
    <li><b>LR schedules</b> start large, end small. Warmup prevents early instability (vital for Transformers).</li>
  </ul></div>

  <h2>Loss functions</h2>
  <p><b>Cross-entropy</b> with one-hot labels: <span class="m">L = −Σ yᵢ log(pᵢ) = −log(p_true)</span>. Example: true class 2, p = [0.2, 0.7, 0.1] → L = −log(0.7) ≈ 0.36.</p>
  <p>Paired with sigmoid, CE's gradient simplifies to <span class="m">ŷ − y</span> — the sigmoid derivative cancels, so no vanishing. MSE+sigmoid includes σ′(z) ≤ 0.25, which vanishes at saturation. CE also punishes confidence: ŷ=0.02 for y=1 gives −log(0.02) ≈ 3.9 vs MSE's (0.98)² ≈ 0.96.</p>

  <h2>Optimizers</h2>
  <table class="tbl">
    <tr><th>Optimizer</th><th>Idea</th></tr>
    <tr><td>Mini-batch SGD</td><td>Batch 32–256; balances speed &amp; gradient quality</td></tr>
    <tr><td>+ Momentum (β=0.9)</td><td>Velocity from past gradients; cancels zig-zag</td></tr>
    <tr><td>AdaGrad / RMSProp</td><td>Per-parameter adaptive rates (divide by √ of squared-gradient EMA)</td></tr>
    <tr><td><b>Adam</b></td><td>Momentum (β₁=0.9) + RMSProp (β₂=0.999) + bias correction</td></tr>
  </table>

  <h2>Learning-rate schedules</h2>
  <ul>
    <li><b>Cosine annealing</b> — smooth decay, no “when to decay” hyperparameter.</li>
    <li><b>Warmup</b> (1–5% of training) — avoids early instability from random gradients.</li>
    <li><b>ReduceLROnPlateau</b> — cut LR when the monitored metric (e.g. val loss) stalls.</li>
    <li><b>LR finder</b> — sweep 10⁻⁷ → 10 in one epoch to find the good range.</li>
  </ul>

  <div class="callout trap"><span class="tag">Exam trap</span>
  “Adam has momentum, so I don't need a schedule” is wrong. Adam adapts <i>per-parameter</i> scale, but the global step size still needs to shrink over time — explore broadly early, settle precisely late.</div>`
},

/* ============ W3S1 ============ */
{
  id:"regularization", week:"Week 3", title:"Regularization",
  blurb:"L2/weight decay, dropout, data augmentation, early stopping.",
  lead:"Deep nets have far more parameters than samples — without regularization they memorize, including noise.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>Overfitting is the default.</b> Enough parameters can fit even random labels.</li>
    <li><b>L2 / weight decay</b> penalizes large weights; in Adam use <b>AdamW</b> (decoupled).</li>
    <li><b>Dropout</b> = an implicit ensemble. <b>Early stopping</b> + <b>data augmentation</b> complete the toolkit.</li>
  </ul></div>

  <h2>L2 / weight decay</h2>
  <div class="formula">L_reg = L + λ·Σ wᵢ²        w ← (1 − ηλ)·w − η·∇L</div>
  <p>The (1 − ηλ) factor shrinks weights toward the origin each step (geometric “decay”). In adaptive optimizers, plain L2 ≠ weight decay — use <b>AdamW</b>.</p>

  <h2>Dropout</h2>
  <p>Randomly zeros neurons during training. Each mask = a different sub-network, so with n neurons you implicitly train ~2ⁿ sub-networks; inference with all neurons ≈ averaging them. <b>Inverted dropout</b> scales activations by 1/(1−p) during training so test time needs no change — but you must call <span class="m">model.eval()</span> (else dropout stays on and outputs are noisy).</p>

  <h2>The anti-overfitting playbook</h2>
  <ol>
    <li>Data augmentation (free synthetic data)</li>
    <li>Weight decay (AdamW, λ ≈ 1e-4)</li>
    <li>Early stopping (halt when val loss rises; keep best checkpoint)</li>
    <li>Dropout (p ≈ 0.3–0.5)</li>
    <li>Still overfitting? More data or a smaller model.</li>
  </ol>

  <div class="callout trap"><span class="tag">Exam trap</span>
  A <i>very large</i> learning rate is not regularization — it causes divergence. Early stopping doesn't add a penalty term; it selects a checkpoint.</div>`
},

/* ============ W3S2 ============ */
{
  id:"init-norm", week:"Week 3", title:"Initialization &amp; Normalization",
  blurb:"Xavier vs He init, BatchNorm vs LayerNorm, and the debug checklist.",
  lead:"Bad initialization or missing normalization makes signals vanish or explode before training even starts.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>Init sets the starting variance.</b> Xavier for tanh/sigmoid, He for ReLU.</li>
    <li><b>BatchNorm</b> normalizes per feature across the batch; <b>LayerNorm</b> per sample across features (used in Transformers).</li>
    <li><b>Debug systematically</b>, not randomly.</li>
  </ul></div>

  <h2>Initialization</h2>
  <table class="tbl">
    <tr><th>Scheme</th><th>Variance</th><th>For</th></tr>
    <tr><td>Xavier / Glorot</td><td>Var(w) = 1/n_in</td><td>tanh, sigmoid (symmetric)</td></tr>
    <tr><td><b>He</b></td><td>Var(w) = 2/n_in</td><td>ReLU &amp; variants</td></tr>
  </table>
  <p>ReLU zeros half its inputs, halving variance per layer. He <b>doubles</b> the variance (2/n vs 1/n) to compensate — Xavier under ReLU lets activations collapse.</p>

  <h2>Normalization</h2>
  <p><b>BatchNorm:</b> normalize each feature across the mini-batch, then learnable γ, β. At inference uses <b>running averages</b> from training — forget <span class="m">model.eval()</span> and predictions become batch-dependent and noisy. Great for CNNs / large batches.</p>
  <p><b>LayerNorm:</b> normalize each sample across its own features (self-contained). Essential for Transformers and variable-length sequences (batch size can be 1).</p>

  <h2>The debugging checklist</h2>
  <ol>
    <li>Overfit a single batch (sanity check).</li>
    <li>Check tensor shapes.</li>
    <li>Verify initial loss ≈ ln(k) for k classes (ln(10) ≈ 2.30). 4.5 ⇒ wrong loss / double softmax / bad labels.</li>
    <li>Gradient check (analytic vs finite-difference).</li>
    <li>Train on a small subset, then scale up.</li>
  </ol>
  <p><b>Loss → NaN?</b> Exploding gradients (lower LR / clip), bad init (use He), or log(0) overflow (add ε).</p>`
},

/* ============ W4S1 ============ */
{
  id:"convolutions", week:"Week 4", title:"Convolutions",
  blurb:"Local connectivity, parameter sharing, output sizes, receptive fields.",
  lead:"Convolutions exploit image structure: nearby pixels relate, distant ones don't — so connect locally and share weights.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>Local connectivity</b> — each neuron sees a small patch, not the whole image.</li>
    <li><b>Convolution = slide, multiply, sum.</b> Different filters detect edges, textures, corners.</li>
    <li><b>Parameter sharing</b> — one 3×3 filter = 9 weights, reused everywhere, regardless of image size.</li>
  </ul></div>

  <h2>Why not fully-connected on images?</h2>
  <p>A 128×128×3 image into a 256-neuron FC layer = 128·128·3·256 ≈ <b>12.6M weights</b> for one layer — wasteful, overfits, and ignores spatial structure.</p>

  <h2>Output-size formula (memorise it)</h2>
  <div class="formula">out = ⌊ (W − F + 2P) / S ⌋ + 1     (W=input, F=filter, P=padding, S=stride)</div>
  <p>Example: W=13, F=5, P=2, S=2 → (13−5+4)/2 + 1 = <b>7</b> → output 7×7.</p>

  <h2>Parameters in a conv layer</h2>
  <div class="formula">params = C_out × (F × F × C_in + 1)      (+1 = bias per filter)</div>

  <h2>Receptive field</h2>
  <div class="formula">RF = 1 + L·(F − 1)   for L stacked F×F layers (stride 1)</div>
  <p>Two 3×3 layers → 5×5; three → 7×7. Stacking small filters builds the same receptive field as a big one, with fewer parameters and more non-linearity.</p>

  <div class="callout trap"><span class="tag">Exam trap</span>
  Parameter sharing makes sense for images (a vertical edge can appear anywhere) but not for tabular features (“age” and “income” have different meanings). Max pooling discards exact location — bad for segmentation / super-resolution.</div>`
},

/* ============ W4S2 ============ */
{
  id:"cnn-arch", week:"Week 4", title:"CNN Architectures",
  blurb:"LeNet → AlexNet → VGG → Inception → ResNet, and skip connections.",
  lead:"The evolution of CNNs is a story of going deeper — and the tricks that made depth trainable.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>Small filters + depth</b> beat large filters (three 3×3 = one 7×7, 45% fewer params, more non-linearity).</li>
    <li><b>1×1 convolutions</b> mix channels and act as cheap bottlenecks (256→64).</li>
    <li><b>Skip connections</b> (ResNet) solve the depth/degradation problem.</li>
  </ul></div>

  <h2>The lineage</h2>
  <table class="tbl">
    <tr><th>Model</th><th>Contribution</th></tr>
    <tr><td>LeNet-5 (1998)</td><td>First CNN — digits</td></tr>
    <tr><td>AlexNet (2012)</td><td>Deep + ReLU + GPU + dropout; launched the DL era</td></tr>
    <tr><td>VGG (2014)</td><td>Uniform 3×3 filters + depth (138M params)</td></tr>
    <tr><td>GoogLeNet / Inception</td><td>1×1 bottlenecks + global avg pooling (5M params, better than VGG)</td></tr>
    <tr><td>ResNet (2015)</td><td>Skip connections → 152+ layers, 3.6% top-5 error</td></tr>
  </table>

  <h2>The degradation problem</h2>
  <p>A 56-layer plain net has <b>higher training error</b> than a 20-layer one. That's not overfitting (training error itself is high) — it's an <b>optimization failure</b>: plain deep nets struggle to even learn identity mappings.</p>
  <div class="formula">ResNet block:  y = F(x) + x</div>
  <p>The shortcut is a gradient highway. If the optimum is near identity, the block just learns F(x) = 0 (easy with weight decay) instead of fitting H(x) = x directly.</p>

  <h2>Why 1×1 convolutions matter</h2>
  <p>They reduce channel count before expensive 3×3/5×5 ops (e.g. 256→64), cutting computation up to ~90%. Without them, concatenating Inception's parallel paths makes channels explode.</p>`
},

/* ============ W5S1 ============ */
{
  id:"transfer", week:"Week 5", title:"Transfer Learning &amp; CNN Applications",
  blurb:"Feature extraction vs fine-tuning, detection (R-CNN/YOLO), segmentation (U-Net).",
  lead:"In practice you almost never train from scratch — you stand on a pre-trained backbone.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>Feature extraction</b> (freeze all, train new head) for small, similar-domain data; <b>fine-tuning</b> (unfreeze some layers, small LR) for more data / different domains.</li>
    <li><b>Detection = what + where:</b> Faster R-CNN (two-stage, accurate) vs YOLO (single-shot, real-time).</li>
    <li><b>Segmentation = per-pixel classification:</b> encoder-decoder (U-Net) with skip connections.</li>
  </ul></div>

  <h2>When to use which strategy (2×2)</h2>
  <table class="tbl">
    <tr><th></th><th>Similar domain</th><th>Different domain</th></tr>
    <tr><th>Small data</th><td>Feature extraction</td><td>Fine-tune later layers (carefully)</td></tr>
    <tr><th>Large data</th><td>Fine-tune more layers</td><td>Fine-tune all / consider scratch</td></tr>
  </table>
  <p>Use a <b>small LR</b> on pre-trained layers: a large LR destroys useful ImageNet features in the first few updates (catastrophic forgetting).</p>

  <h2>Object detection</h2>
  <p><b>Faster R-CNN:</b> a Region Proposal Network shares backbone features and proposes ~2000 regions — far faster than sliding windows. <b>YOLO:</b> grid-based predictions in one pass, real-time. IoU &gt; 0.5 = a “correct” detection.</p>

  <h2>Segmentation (U-Net)</h2>
  <p>Encoder downsamples to build semantics; decoder upsamples to full resolution. <b>Skip connections</b> pass high-res spatial detail from encoder to decoder — without them, boundaries are blurry.</p>

  <div class="callout trap"><span class="tag">Exam trap</span>
  Poor performance on X-rays after fine-tuning on ImageNet = <b>domain shift</b>. Simplest fix: fine-tune on a small labelled target set (even 100–500 samples helps).</div>`
},

/* ============ W5S2 ============ */
{
  id:"rnn", week:"Week 5", title:"Sequence Modeling: RNNs",
  blurb:"Recurrence, weight sharing over time, BPTT, vanishing gradients.",
  lead:"RNNs add memory: the same weights run at every timestep, carrying a hidden state forward.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>Weight sharing over time</b> handles variable-length sequences with fixed parameters.</li>
    <li><b>BPTT</b> unrolls the loop — a T-step sequence is like a T-layer feedforward net.</li>
    <li><b>Vanishing gradients</b> limit long-range learning (~20 steps), motivating LSTMs/GRUs.</li>
  </ul></div>

  <h2>The recurrence</h2>
  <div class="formula">hₜ = tanh(W_xh·xₜ + W_hh·hₜ₋₁ + b)</div>
  <p>Three shared matrices: <b>W_xh</b> (input→hidden), <b>W_hh</b> (hidden→hidden, the memory), <b>W_hy</b> (hidden→output).</p>

  <h2>Backprop Through Time (BPTT)</h2>
  <p>The unrolled RNN is a deep feedforward net — each timestep ≈ one layer. Gradients involve multiplying Jacobians across all timesteps (a product of many matrices).</p>

  <h2>Vanishing gradients over time</h2>
  <p>If the largest singular value of W_hh is &lt; 1, gradients decay exponentially. Example: 0.9⁵⁰ ≈ 0.005 — only ~0.5% of the gradient from step 50 reaches step 1, so early inputs are effectively unlearnable.</p>

  <h2>Configurations</h2>
  <table class="tbl">
    <tr><th>Type</th><th>Examples</th></tr>
    <tr><td>Many-to-one</td><td>Sentiment analysis, document classification</td></tr>
    <tr><td>Many-to-many</td><td>POS tagging, machine translation, NER</td></tr>
  </table>`
},

/* ============ W6S1 ============ */
{
  id:"lstm-gru", week:"Week 6", title:"LSTMs &amp; GRUs",
  blurb:"Gating mechanisms, the cell-state gradient highway, bidirectional/stacked.",
  lead:"Gates give RNNs controlled memory — solving the vanishing-gradient problem with additive cell-state updates.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>LSTM:</b> a cell state (gradient highway) plus three gates — forget, input, output.</li>
    <li><b>GRU:</b> same idea, two gates (reset, update), ~75% of LSTM params, similar performance.</li>
    <li><b>Bidirectional</b> needs the whole sequence; <b>stacked</b> = hierarchical features.</li>
  </ul></div>

  <h2>The LSTM cell state</h2>
  <div class="formula">Cₜ = fₜ ⊙ Cₜ₋₁ + iₜ ⊙ C̃ₜ</div>
  <p>Because the update is <b>additive</b>, ∂Cₜ/∂Cₜ₋₁ = fₜ (element-wise) — no repeated matrix multiply, so gradients don't vanish. Gates are sigmoids (0 = block, 1 = pass): forget (erase), input (write), output (expose).</p>
  <ul>
    <li><b>Forget gate all 1s:</b> cell state preserved forever (never forgets).</li>
    <li><b>Forget gate all 0s:</b> wiped every step (memoryless).</li>
  </ul>

  <h2>GRU</h2>
  <div class="formula">hₜ = (1 − zₜ) ⊙ hₜ₋₁ + zₜ ⊙ h̃ₜ</div>
  <p>The update gate handles forgetting and adding in one op. When zₜ = 0, hₜ = hₜ₋₁ — perfect identity pass-through and gradient flow.</p>

  <div class="callout trap"><span class="tag">Exam trap</span>
  Real-time/streaming speech-to-text can't use a bidirectional LSTM — it needs the full sequence up front. For short texts (10–20 words) a GRU is usually enough.</div>`
},

/* ============ W6S2 ============ */
{
  id:"seq2seq", week:"Week 6", title:"Seq2Seq &amp; Attention",
  blurb:"Encoder-decoder bottleneck, attention, Query-Key-Value.",
  lead:"Attention removes the fixed-context-vector bottleneck by letting the decoder look back at every encoder state.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>Basic encoder-decoder</b> squeezes everything into one context vector — fails on long inputs.</li>
    <li><b>Attention</b> computes a fresh weighted sum of all encoder states at each decoding step.</li>
    <li><b>Query-Key-Value</b> is the universal framework — exactly what Transformers use.</li>
  </ul></div>

  <h2>The bottleneck</h2>
  <p>The decoder only receives the encoder's final hidden state — one fixed-size vector. Early words are “far away” in the graph and fade. Attention fixes this.</p>

  <h2>Attention in three steps</h2>
  <ol>
    <li>Score each encoder state: <span class="m">eₜᵢ = score(sₜ, hᵢ)</span></li>
    <li>Normalize: <span class="m">αₜ = softmax(eₜ)</span></li>
    <li>Context: <span class="m">cₜ = Σᵢ αₜᵢ·hᵢ</span></li>
  </ol>

  <h2>Variants &amp; QKV</h2>
  <table class="tbl">
    <tr><th>Bahdanau (additive)</th><th>Luong (dot-product)</th></tr>
    <tr><td>vᵀ tanh(W_s s + W_h h)</td><td>sᵀh</td></tr>
    <tr><td>Learnable, expressive, slower</td><td>No params, faster, scales to large dims</td></tr>
  </table>
  <p>In translation: <b>Query</b> = current decoder state, <b>Keys</b> = encoder states (what each advertises), <b>Values</b> = encoder states (info retrieved). <b>Soft</b> attention (weighted sum) is differentiable; <b>hard</b> attention (argmax) is not.</p>`
},

/* ============ W7S1 ============ */
{
  id:"transformer", week:"Week 7", title:"Transformers &amp; Self-Attention",
  blurb:"Scaled dot-product attention, multi-head, positional encoding, masking.",
  lead:"“Attention is all you need” — drop recurrence entirely; every token attends to every other in parallel.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>Self-attention</b> removes sequential processing — O(1) path between any two positions.</li>
    <li><b>Multi-head</b> attends to different representation subspaces (syntax, coreference, semantics).</li>
    <li><b>Positional encoding</b> restores word order (attention itself is permutation-invariant).</li>
  </ul></div>

  <h2>Scaled dot-product attention</h2>
  <div class="formula">Attention(Q,K,V) = softmax( QKᵀ / √d_k ) · V</div>
  <p>Divide by √d_k because large d_k makes dot products grow, pushing softmax into saturation (near-zero gradients). Scaling keeps the variance ≈ 1.</p>

  <h2>Multi-head attention</h2>
  <p>Run h heads with separate W_Q, W_K, W_V projections, then concatenate. With d_model = 512 and h = 8, each head's <span class="m">d_k = 512/8 = 64</span>.</p>

  <h2>Positional encoding</h2>
  <p>Sinusoidal sin/cos at different frequencies give each position a unique signature, added to embeddings. Remove it and “dog bites man” = “man bites dog”.</p>

  <h2>Masking &amp; complexity</h2>
  <p>The <b>decoder</b> uses a causal mask (future positions → −∞ before softmax) so it can't peek ahead; the <b>encoder</b> sees everything, no mask. Complexity: self-attention O(n²·d) vs recurrent O(n·d²) — attention is cheaper when n &lt; d, costlier for very long sequences.</p>`
},

/* ============ W7S2 ============ */
{
  id:"bert-gpt", week:"Week 7", title:"BERT, GPT &amp; Beyond",
  blurb:"Pre-train + fine-tune, encoder vs decoder, tokenization.",
  lead:"The pre-train-then-fine-tune paradigm made task-specific from-scratch training obsolete.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>Pre-train</b> on massive unlabeled text, then <b>fine-tune</b> on a small labelled set.</li>
    <li><b>BERT vs GPT:</b> the only architectural difference is the attention mask.</li>
    <li><b>Tokenization</b> (BPE/WordPiece) shapes capabilities — and causes arithmetic errors.</li>
  </ul></div>

  <h2>BERT vs GPT</h2>
  <table class="tbl">
    <tr><th></th><th>BERT</th><th>GPT</th></tr>
    <tr><td>Architecture</td><td>Encoder-only</td><td>Decoder-only</td></tr>
    <tr><td>Attention</td><td>Bidirectional</td><td>Causal (left-to-right)</td></tr>
    <tr><td>Training</td><td>Masked LM</td><td>Next-token prediction</td></tr>
    <tr><td>Best at</td><td>Understanding (classification, NER, QA)</td><td>Generation</td></tr>
  </table>
  <p>BERT can't generate text: bidirectional attention sees all positions at once, so it has no causal ordering for sequential generation.</p>

  <h2>Scaling &amp; emergent abilities</h2>
  <p>GPT-3 does translation from 2–3 prompt examples with <b>no weight updates</b> — <b>few-shot / in-context learning</b>. Doubling sequence length quadruples self-attention memory (QKᵀ is n×n).</p>

  <h2>Tokenization</h2>
  <p>Subword tokenization splits rare words into frequent pieces. Numbers tokenize inconsistently (“15213” → [“152”, “13”]), so the model operates on chunks, not digits — which is why LLMs fumble arithmetic.</p>`
},

/* ============ W8S1 ============ */
{
  id:"ann-tabular", week:"Week 8", title:"ANN: Regression &amp; Classical ML",
  blurb:"The PyTorch training loop, when trees beat MLPs, bias-variance, ROC/AUC.",
  lead:"On small tabular data, classical ML often wins — always build a baseline before reaching for deep learning.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>Classical ML dominates small tabular data</b> (&lt; ~10K rows). Trees handle non-linearity, mixed types, missing values gracefully.</li>
    <li><b>The five-step training loop</b> is identical across every architecture.</li>
    <li><b>Regularization</b> (dropout, L2) closes the generalization gap on small data.</li>
  </ul></div>

  <h2>The five steps (memorise)</h2>
  <div class="formula">1. preprocess (StandardScaler)   2. define model   3. choose loss
4. optimize (Adam)               5. monitor train/val curves</div>
  <p>StandardScaler (zero mean, unit variance) is essential: without it a feature on 0–100000 swamps one on 0–1, biasing gradient updates. Loss choice: MSELoss (regression), BCELoss (binary, needs a sigmoid <b>output</b>), CrossEntropy (multi-class).</p>

  <h2>The loop in code</h2>
  <div class="formula">optimizer.zero_grad()      # 1 clear grads
y_pred = model(X)          # 2 forward
loss = criterion(y_pred,y) # 3 loss
loss.backward()            # 4 backprop
optimizer.step()           # 5 update</div>

  <h2>Bias-variance</h2>
  <p><b>High bias</b> (underfit): both train &amp; val error high → add capacity. <b>High variance</b> (overfit): low train, high val → regularize / more data. Random Forests reduce variance via bagging — why they generalize well on small data.</p>

  <h2>ROC / AUC</h2>
  <p>ROC plots TPR vs FPR across thresholds. <b>AUC</b> = P(score(positive) &gt; score(negative)). 0.5 = random, 1.0 = perfect, ≥0.90 = excellent. Preferred over accuracy on imbalanced data (95%-negative → 95% accuracy but AUC 0.5).</p>

  <div class="callout trap"><span class="tag">Exam trap</span>
  A 3% R² gap (RF 0.82 vs MLP 0.79) doesn't make the MLP useless — but if the simpler model meets requirements, prefer it. DL wins at 100K+ samples or very complex interactions.</div>`
},

/* ============ W8S2 ============ */
{
  id:"style-transfer", week:"Week 8", title:"Neural Style Transfer",
  blurb:"Optimizing the image (not weights), Gram matrices, content vs style layers.",
  lead:"Freeze the network, optimize the pixels: match a photo's content and a painting's style statistics.",
  html:`
  <div class="callout key"><span class="tag">Key takeaways</span>
  <ul>
    <li><b>CNNs encode a hierarchy:</b> shallow layers = textures/edges (style), deep layers = objects (content).</li>
    <li><b>Optimize the image, not the network.</b> VGG19 is frozen; pixels are the variables (LBFGS).</li>
    <li><b>Gram matrices</b> encode style as feature-channel correlations, discarding spatial location.</li>
  </ul></div>

  <h2>The setup</h2>
  <p>VGG19 is a <b>frozen feature extractor</b>. The generated image starts as a copy of the content photo; gradient descent (LBFGS) adjusts its pixels to minimise a composite loss:</p>
  <div class="formula">L = α·L_content + β·L_style + γ·L_TV</div>
  <p>Increase <b>α</b> to preserve content; increase <b>β</b> for stronger style; <b>γ</b> (total-variation) smooths out high-frequency noise.</p>

  <h2>Content vs style layers</h2>
  <p>Content is read from a <b>deep</b> layer (conv4_2): deep enough for semantic structure, not so deep that spatial detail is lost. Style is read from <b>multiple shallow-to-deep</b> layers (conv1_1 … conv5_1).</p>

  <h2>Gram matrix</h2>
  <div class="formula">Gᵢⱼ = (1 / C·N) · Σ_k Fᵢₖ·Fⱼₖ</div>
  <p>It measures how strongly channels i and j co-activate across all spatial positions — capturing <b>which textures co-occur</b> while collapsing location (so style is position-invariant).</p>

  <div class="callout"><span class="tag">Why LBFGS?</span> The image pixel space is smooth and the whole “dataset” is a single image (no mini-batching), so a quasi-Newton optimizer converges in ~300 iterations. For training network weights on big datasets, Adam wins.</div>`
}

];
