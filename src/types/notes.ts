export type ValueTag = 'User-Defined' | 'Constant' | 'Formula-Defined';

export interface Matrix4x5Spec {
  id: string;
  symbol: string;
  label: string;
  rowLabels: string[];
  colLabels: string[];
  values: number[][]; // Strictly 4 rows x 5 columns, 20 unique values
  tag: ValueTag;
  tracePrefix: string; // e.g., "d1t1-E" -> cells get "d1t1-E-r0c0"
}

export interface WeightBiasLayerSpec {
  layerName: string;
  weights: { id: string; symbol: string; value: number; tag: ValueTag }[]; // >= 2 weights, all distinct
  bias: { id: string; symbol: string; value: number; tag: ValueTag }; // >= 1 bias
}

export interface FormulaTerm {
  id: string;
  latex: string;
  label: string;
  tag?: ValueTag;
}

export interface CalculationStep {
  id: string;
  title: string;
  formulaRich: string; // Rich markup supporting {{traceId|display|tag}} and $$latex$$
  arithmeticRich: string; // Explicit no-skipping arithmetic with {{traceId|display|tag}}
  resultId: string;
  resultDisplay: string;
  resultTag: ValueTag;
}

export interface EpochBlock {
  epochNumber: 1 | 2 | 3 | 4;
  title: string;
  rewrittenFormulaLatex: string;
  steps: CalculationStep[];
}

export interface TraceEdge {
  from: string;
  to: string;
}

export type VisualKind =
  | 'd1t1_embeddings_3d'
  | 'd1t2_norm_balls_3d'
  | 'd1t3_curse_dim_3d'
  | 'd1t4_layernorm_rmsnorm_3d'
  | 'd2t1_inner_proj_3d'
  | 'd2t2_orthonormal_basis_3d'
  | 'd2t3_gram_schmidt_3d'
  | 'd2t4_qr_grad_norm_3d'
  | 'd3t1_linear_map_3d'
  | 'd3t2_col_space_3d'
  | 'd3t3_null_space_3d'
  | 'd3t4_rank_nullity_3d'
  | 'd4t1_eigenvectors_3d'
  | 'd4t2_char_poly_3d'
  | 'd4t3_diagonalization_3d'
  | 'd4t4_spectral_radius_3d'
  | 'd5t1_spectral_axes_3d'
  | 'd5t2_quadratic_surface_3d'
  | 'd5t3_rayleigh_sphere_3d'
  | 'd5t4_hessian_saddle_3d'
  | 'd6t1_svd_factors_3d'
  | 'd6t2_svd_3step_ellipsoid_3d'
  | 'd6t3_gram_svd_3d'
  | 'd6t4_lsa_pseudoinverse_3d'
  | 'd7t1_rank1_surface_3d'
  | 'd7t2_eckart_young_3d'
  | 'd7t3_error_bounds_3d'
  | 'd7t4_lora_manifold_3d'
  | 'd8t1_grad_field_3d'
  | 'd8t2_quad_gradient_3d'
  | 'd8t3_backprop_tensor_3d'
  | 'd8t4_dim_contraction_3d'
  | 'd9t1_jacobian_tangent_3d'
  | 'd9t2_chain_jacobian_3d'
  | 'd9t3_jvp_vjp_3d'
  | 'd9t4_autodiff_complexity_3d'
  | 'd10t1_hessian_symmetry_3d'
  | 'd10t2_taylor_approx_3d'
  | 'd10t3_newton_trajectory_3d'
  | 'd10t4_adam_vs_newton_3d'
  | 'd11t1_pd_bowl_3d'
  | 'd11t2_precision_ellipsoid_3d'
  | 'd11t3_mahalanobis_contours_3d'
  | 'd11t4_cholesky_sampling_3d'
  | 'd12t1_norm_geometry_3d'
  | 'd12t2_ill_conditioned_3d'
  | 'd12t3_lipschitz_bound_3d'
  | 'd12t4_power_iteration_3d'
  | 'd13t1_tensor_outer_3d'
  | 'd13t2_tensor_contraction_3d'
  | 'd13t3_einsum_index_3d'
  | 'd13t4_mha_einsum_3d'
  | 'd14t1_scaled_attention_3d'
  | 'd14t2_qk_alignment_3d'
  | 'd14t3_lowrank_bottleneck_3d'
  | 'd14t4_softmax_simplex_3d'
  | 'd15t1_norm_ortho_synthesis_3d'
  | 'd15t2_svd_lora_synthesis_3d'
  | 'd15t3_autodiff_hessian_3d'
  | 'd15t4_attention_spectral_3d'
  | 'd16t1_convex_chord_3d'
  | 'd16t2_tangent_hessian_3d'
  | 'd16t3_epigraph_jensen_3d'
  | 'd16t4_elbo_bound_3d'
  | 'd17t1_kink_loss_3d'
  | 'd17t2_subgradient_cone_3d'
  | 'd17t3_fermat_minimum_3d'
  | 'd17t4_lasso_soft_thresh_3d'
  | 'd18t1_descent_lemma_3d'
  | 'd18t2_lr_stability_3d'
  | 'd18t3_strong_convex_3d'
  | 'd18t4_convergence_rates_3d'
  | 'd19t1_sgd_unbiased_3d'
  | 'd19t2_variance_scaling_3d'
  | 'd19t3_noise_ball_3d'
  | 'd19t4_flat_vs_sharp_3d'
  | 'd20t1_polyak_momentum_3d'
  | 'd20t2_heavy_ball_ode_3d'
  | 'd20t3_ravine_cancel_3d'
  | 'd20t4_kappa_sqrt_3d'
  | 'd21t1_overshoot_3d'
  | 'd21t2_lookahead_brake_3d'
  | 'd21t3_nesterov_rate_3d'
  | 'd21t4_nadam_trajectory_3d'
  | 'd22t1_anisotropic_scales_3d'
  | 'd22t2_adagrad_accum_3d'
  | 'd22t3_dying_lr_3d'
  | 'd22t4_rmsprop_ema_3d'
  | 'd23t1_adam_moments_3d'
  | 'd23t2_bias_dilemma_3d'
  | 'd23t3_geom_proof_3d'
  | 'd23t4_adam_scale_3d'
  | 'd24t1_sgd_l2_wd_3d'
  | 'd24t2_adam_l2_flaw_3d'
  | 'd24t3_adamw_decoupled_3d'
  | 'd24t4_llm_adamw_3d'
  | 'd25t1_critical_saddles_3d'
  | 'd25t2_highloss_minima_3d'
  | 'd25t3_strict_saddle_3d'
  | 'd25t4_saddle_escape_3d'
  | 'd26t1_newton_bottleneck_3d'
  | 'd26t2_secant_eqn_3d'
  | 'd26t3_lbfgs_twoloop_3d'
  | 'd26t4_lbfgs_noise_3d'
  | 'd27t1_euclidean_flaw_3d'
  | 'd27t2_fisher_metric_3d'
  | 'd27t3_natural_grad_3d'
  | 'd27t4_kl_trust_rlhf_3d'
  | 'd28t1_constant_lr_flaw_3d'
  | 'd28t2_linear_warmup_3d'
  | 'd28t3_cosine_decay_3d'
  | 'd28t4_batch_scaling_3d'
  | 'd29t1_sharp_vs_flat_3d'
  | 'd29t2_sam_minimax_3d'
  | 'd29t3_sam_twostep_3d'
  | 'd29t4_vit_hessian_sam_3d'
  | 'd30t1_m2_pillar1_convex_3d'
  | 'd30t2_m2_pillar2_accel_3d'
  | 'd30t3_m2_pillar3_adamw_3d'
  | 'd30t4_m2_capstone_3d'
  | 'd31t1_kolmogorov_triplet_3d'
  | 'd31t2_mass_conservation_3d'
  | 'd31t3_multivar_jacobian_3d'
  | 'd31t4_normalizing_flow_3d'
  | 'd32t1_mvn_ellipsoids_3d'
  | 'd32t2_precision_zeros_3d'
  | 'd32t3_schur_conditioning_3d'
  | 'd32t4_uncertainty_bound_3d'
  | 'd33t1_log_likelihood_3d'
  | 'd33t2_mle_kl_equiv_3d'
  | 'd33t3_mse_bce_noise_3d'
  | 'd33t4_softmax_ce_llm_3d'
  | 'd34t1_bayes_posterior_3d'
  | 'd34t2_map_penalized_3d'
  | 'd34t3_gaussian_laplace_priors_3d'
  | 'd34t4_bvm_asymptotics_3d'
  | 'd35t1_shannon_entropy_3d'
  | 'd35t2_diff_entropy_3d'
  | 'd35t3_mutual_info_3d'
  | 'd35t4_ib_perplexity_3d'
  | 'd36t1_gibbs_ineq_3d'
  | 'd36t2_kl_asymmetry_3d'
  | 'd36t3_forward_kl_cover_3d'
  | 'd36t4_reverse_kl_modes_3d'
  | 'd37t1_disjoint_jsd_3d'
  | 'd37t2_jsd_gan_3d'
  | 'd37t3_wasserstein_emd_3d'
  | 'd37t4_wgan_gp_3d'
  | 'd38t1_intractable_post_3d'
  | 'd38t2_elbo_decomp_3d'
  | 'd38t3_recon_vs_kl_3d'
  | 'd38t4_gaussian_kl_vae_3d'
  | 'd39t1_stochastic_node_3d'
  | 'd39t2_reinforce_var_3d'
  | 'd39t3_reparam_lotus_3d'
  | 'd39t4_pathwise_vae_3d'
  | 'd40t1_mc_scaling_3d'
  | 'd40t2_importance_ppo_3d'
  | 'd40t3_reinforce_tokens_3d'
  | 'd40t4_grpo_alignment_3d'
  | 'd41t1_markov_kernel_3d'
  | 'd41t2_chapman_kolmogorov_3d'
  | 'd41t3_stationary_balance_3d'
  | 'd41t4_ddpm_noising_3d'
  | 'd42t1_markov_chebyshev_3d'
  | 'd42t2_hoeffding_subgauss_3d'
  | 'd42t3_jl_projection_3d'
  | 'd42t4_thin_shell_3d'
  | 'd43t1_law_total_exp_3d'
  | 'd43t2_law_total_var_3d'
  | 'd43t3_moment_method_3d'
  | 'd43t4_clt_berry_esseen_3d'
  | 'd44t1_Neyman_pearson_roc_3d'
  | 'd44t2_likelihood_ratio_wilks_3d'
  | 'd44t3_fdr_benjamini_hochberg_3d'
  | 'd44t4_ab_sequential_mde_3d'
  | 'd45t1_m3_pillar1_prob_3d'
  | 'd45t2_m3_pillar2_info_3d'
  | 'd45t3_m3_pillar3_vi_mc_3d'
  | 'd45t4_m3_capstone_pipeline_3d'
  | 'd46t1_bias_variance_noise_3d'
  | 'd46t2_double_descent_3d'
  | 'd46t3_rademacher_sym_3d'
  | 'd46t4_vc_sauer_shelah_3d'
  | 'd47t1_mercer_kernel_gram_3d'
  | 'd47t2_rkhs_representer_3d'
  | 'd47t3_krr_gp_equivalence_3d'
  | 'd47t4_ntk_lazy_regime_3d'
  | 'd48t1_pac_bayes_mcallester_3d'
  | 'd48t2_algorithmic_stability_3d'
  | 'd48t3_info_gen_xu_raginsky_3d'
  | 'd48t4_flat_minima_pac_bayes_3d'
  | 'd49t1_ddpm_markov_chain_3d'
  | 'd49t2_closed_form_marginal_3d'
  | 'd49t3_snr_linear_cosine_3d'
  | 'd49t4_tractable_posterior_3d'
  | 'd50t1_vlb_decomposition_3d'
  | 'd50t2_gaussian_kl_posterior_3d'
  | 'd50t3_mean_to_noise_reparam_3d'
  | 'd50t4_l_simple_weighting_3d'
  | 'd51t1_stein_score_field_3d'
  | 'd51t2_denoising_score_match_3d'
  | 'd51t3_noise_score_equiv_3d'
  | 'd51t4_annealed_langevin_3d'
  | 'd52t1_brownian_wiener_paths_3d'
  | 'd52t2_ito_lemma_drift_3d'
  | 'd52t3_vp_vs_ve_sde_3d'
  | 'd52t4_fokker_planck_pde_3d'
  | 'd53t1_anderson_reverse_sde_3d'
  | 'd53t2_prob_flow_ode_3d'
  | 'd53t3_ode_exact_likelihood_3d'
  | 'd53t4_ddim_heun_dpm_solver_3d'
  | 'd54t1_curved_vs_straight_3d'
  | 'd54t2_conditional_flow_matching_3d'
  | 'd54t3_ot_linear_interpolant_3d'
  | 'd54t4_rectified_flow_sd3_3d'
  | 'd55t1_bayes_cond_score_3d'
  | 'd55t2_cfg_cond_dropout_3d'
  | 'd55t3_cfg_extrapolated_score_3d'
  | 'd55t4_cfg_diversity_fidelity_3d'
  | 'd56t1_hypersphere_cosine_temp_3d'
  | 'd56t2_infonce_pull_push_3d'
  | 'd56t3_infonce_mi_bound_3d'
  | 'd56t4_clip_siglip_rag_3d'
  | 'd57t1_kl_constrained_rlhf_3d'
  | 'd57t2_closed_form_opt_policy_3d'
  | 'd57t3_bradley_terry_pref_3d'
  | 'd57t4_dpo_loss_gradient_3d'
  | 'd58t1_invariance_equivariance_3d'
  | 'd58t2_so3_se3_rotations_3d'
  | 'd58t3_lie_groups_algebras_3d'
  | 'd58t4_se3_alphafold_frames_3d'
  | 'd59t1_power_law_scaling_3d'
  | 'd59t2_kaplan_vs_chinchilla_3d'
  | 'd59t3_lagrange_compute_opt_3d'
  | 'd59t4_chinchilla_20_tokens_3d'
  | 'd60t1_grand_4module_synthesis_3d'
  | 'd60t2_fwd_bwd_multimodal_trace_3d'
  | 'd60t3_mastery_defense_60days_3d'
  | 'd60t4_arxiv_research_roadmap_3d';

export interface VisualControl {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unit?: string;
}

export interface VisualSpec {
  kind: VisualKind;
  title: string;
  caption: string;
  is3D: boolean;
  controls: VisualControl[];
}

export interface TopicNote {
  id: string; // e.g., "d1t1"
  dayNumber: number;
  topicNumber: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  definition: string;
  roleInML: string;
  mathWorking: {
    mainFormulaLatex: string;
    clickableTerms: FormulaTerm[];
    explanationSteps: string[];
  };
  visual: VisualSpec;
  example: {
    scenarioTitle: string;
    problemStatement: string;
    matrices: Matrix4x5Spec[];
    weightLayers?: WeightBiasLayerSpec[];
    givenValuesRich: string;
    steps: CalculationStep[];
    epochs?: EpochBlock[];
    finalConclusionRich: string;
  };
  pythonCode: string;
  pythonExpectedOutput: string;
  recap: string[];
  traceEdges: TraceEdge[];
}

export interface DayModule {
  dayNumber: number;
  title: string;
  shortLabel: string;
  mlApplication: string;
  topics: [TopicNote, TopicNote, TopicNote, TopicNote];
}

export type AiMlLibraryName = 'PyTorch' | 'TensorFlow' | 'Scikit-Learn' | 'SciPy';

export interface LibraryUseCaseImpl {
  library: AiMlLibraryName;
  apiHighlight: string;
  code: string;
  expectedOutput: string;
}

export interface TopicLibraryUseCase {
  useCaseTitle: string;
  useCaseQuestion: string;
  implementations: LibraryUseCaseImpl[];
}

export interface EndToEndUseCase {
  scenarioTitle: string;
  problemQuestion: string;
  highlightedApis: string[];
  code: string;
  expectedOutput: string;
}
